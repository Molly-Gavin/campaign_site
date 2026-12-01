// Eleventy configuration
// Docs: https://www.11ty.dev/docs/config/

export default function (eleventyConfig) {
  // Copy static assets to the output folder unchanged
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");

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

  return {
    dir: {
      input: "src",
      output: "_site",
    },
    // Process .html pages with Nunjucks so they can use layouts and variables
    htmlTemplateEngine: "njk",
  };
}