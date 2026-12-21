import { HtmlBasePlugin } from "@11ty/eleventy";
// Eleventy configuration
// Docs: https://www.11ty.dev/docs/config/

export default function (eleventyConfig) {
  // ---------- Plugins ----------
  // Adds the path prefix (like /campaign_site/) to every link and file path
  // when the site is built for GitHub Pages. Locally there is no prefix,
  // so nothing changes.
  eleventyConfig.addPlugin(HtmlBasePlugin);
  
  // ---------- Static assets ----------
  // Copy these folders to the output unchanged
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");

  // ---------- Date filters ----------
  // Display format: "October 14, 2026"
  // timeZone UTC prevents dates from shifting back a day in US time zones
  eleventyConfig.addFilter("readableDate", (date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    })
  );

  // Machine format for <time datetime="">: "2026-10-14"
  eleventyConfig.addFilter("isoDate", (date) =>
    new Date(date).toISOString().slice(0, 10)
  );

  // Event display format: "Saturday, December 5, 2026"
  eleventyConfig.addFilter("eventDate", (date) =>
    new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    })
  );

  // ---------- Event filters ----------
  // Today's date as "YYYY-MM-DD" in local time.
  // The en-CA locale formats dates this way, which makes string comparison work.
  const today = () => new Date().toLocaleDateString("en-CA");

  // Events today or later, soonest first
  eleventyConfig.addFilter("upcoming", (events) =>
    events
      .filter((event) => event.date >= today())
      .sort((a, b) => a.date.localeCompare(b.date))
  );

  // Events before today, most recent first
  eleventyConfig.addFilter("past", (events) =>
    events
      .filter((event) => event.date < today())
      .sort((a, b) => b.date.localeCompare(a.date))
  );

  // ---------- List filters ----------
  // Keep only the first n items: collections.news | limit(3)
  // slice copies the items, so the original list is unchanged
  eleventyConfig.addFilter("limit", (items, n) => items.slice(0, n));

    // ---------- Shortcodes ----------
  // Current year for the footer copyright. The site rebuilds every
  // morning, so this updates on its own on January 1.
  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));
  
  // ---------- Settings ----------
  // Must stay last: nothing after a return statement runs
  return {
    dir: {
      input: "src",
      output: "_site",
    },
    // Process .html pages with Nunjucks so they can use layouts and variables
    htmlTemplateEngine: "njk",
  };
}