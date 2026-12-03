/**
 * Form validation
 *
 * Applies to any form with the data-validate attribute.
 * Replaces the browser's built in popups with error messages that stay
 * visible under each field and are announced by screen readers.
 *
 * Without JavaScript, the browser's own required/type/pattern checks
 * still run, because novalidate is only added here.
 */

// Find every form that opted in, and set each one up
document.querySelectorAll("form[data-validate]").forEach(setUpForm);

/**
 * Attach validation behavior to one form.
 */
function setUpForm(form) {
  // Turn off browser popups; this script shows messages instead
  form.setAttribute("novalidate", "");

  // Status area at the top of the form for summary and success messages.
  // role="status" makes screen readers announce changes without moving focus.
  const status = document.createElement("div");
  status.className = "form-status";
  status.setAttribute("role", "status");
  status.setAttribute("tabindex", "-1"); // allows focus to be moved here by script
  form.prepend(status);

  // The fields this script checks (skip buttons)
  const fields = form.querySelectorAll("input, select, textarea");

  // On submit: check everything
  form.addEventListener("submit", (event) => {
    // Stop the page from reloading; there is no form service yet
    event.preventDefault();

    let errorCount = 0;
    let firstInvalid = null;

    fields.forEach((field) => {
      const isValid = validateField(form, field);
      if (!isValid) {
        errorCount++;
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (errorCount > 0) {
      // Summarize, then send the user straight to the first problem
      const word = errorCount === 1 ? "field needs" : "fields need";
      showStatus(status, `${errorCount} ${word} attention before sending.`, "error");
      firstInvalid.focus();
      return;
    }

    // Everything passed: confirm, clear the form, and move focus to the message
    // Each form can set its own message with data-success; otherwise use the default
    // TODO: Replace with a real submission to a form service
    const successMessage = form.dataset.success || "Thank you! Your message has been received. (Demo only: nothing was sent.)";
    showStatus(status, successMessage, "success");
    form.reset();
    status.focus();
  });

  // While typing: once a field has shown an error, re-check it live
  // so the message disappears as soon as the problem is fixed
  fields.forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(form, field);
      }
    });
  });
}

/**
 * Check one field. Shows or clears its error message.
 * Returns true if the field is valid.
 */
function validateField(form, field) {
  // Checkboxes and radios on these forms are optional or have a default
  if (field.type === "checkbox" || field.type === "radio") return true;

  const message = getErrorMessage(form, field);
  setFieldError(field, message);
  return message === "";
}

/**
 * Decide which message (if any) a field needs.
 * Uses the browser's built in validity checks, which read the
 * required, type, pattern, and min attributes from the HTML.
 */
function getErrorMessage(form, field) {
  const validity = field.validity;
  const label = getLabelText(form, field);

  // Text typed into a number field (checked first: the browser
  // treats it as empty, which would otherwise show "is required")
  if (validity.badInput) {
    return `${label} must be a number.`;
  }
  // Empty required field
  if (validity.valueMissing) {
    return field.tagName === "SELECT" ? `Please choose a ${label.toLowerCase()}.` : `${label} is required.`;
  }
  // Email without the right format
  if (validity.typeMismatch && field.type === "email") {
    return "Enter an email address in the format name@example.com.";
  }
  // ZIP code that isn't 5 digits
  if (validity.patternMismatch) {
    return `${label} must be 5 digits, for example 05401.`;
  }
  // Number below the min attribute, like a $0 donation
  if (validity.rangeUnderflow) {
    return `${label} must be at least $${field.min}.`;
  }
  return "";
}

/**
 * Get a field's label text without the "(required)" note.
 * Example: "First name (required)" becomes "First name".
 */
function getLabelText(form, field) {
  const label = form.querySelector(`label[for="${field.id}"]`);
  if (!label) return "This field";
  return label.firstChild.textContent.trim();
}

/**
 * Show or remove the error message below a field,
 * and keep the accessibility attributes in sync.
 */
function setFieldError(field, message) {
  const errorId = `${field.id}-error`;
  let error = document.getElementById(errorId);

  // Create the message element the first time it's needed
  if (!error) {
    error = document.createElement("p");
    error.id = errorId;
    error.className = "form-error";
    field.insertAdjacentElement("afterend", error);
  }

  if (message) {
    error.textContent = message;
    field.setAttribute("aria-invalid", "true"); // screen readers say "invalid"
    addDescribedBy(field, errorId);             // message is read with the field
  } else {
    error.textContent = "";
    field.removeAttribute("aria-invalid");
    removeDescribedBy(field, errorId);
  }
}

/**
 * aria-describedby can hold several ids separated by spaces
 * (for example a hint and an error). These helpers add or remove
 * one id without disturbing the others.
 */
function addDescribedBy(field, id) {
  const ids = (field.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
  if (!ids.includes(id)) ids.push(id);
  field.setAttribute("aria-describedby", ids.join(" "));
}

function removeDescribedBy(field, id) {
  const ids = (field.getAttribute("aria-describedby") || "").split(" ").filter((x) => x && x !== id);
  if (ids.length) {
    field.setAttribute("aria-describedby", ids.join(" "));
  } else {
    field.removeAttribute("aria-describedby");
  }
}

/**
 * Update the status box at the top of the form.
 * type is "error" or "success" and controls the styling.
 */
function showStatus(status, message, type) {
  status.textContent = message;
  status.className = `form-status form-status--${type}`;
}