// Eleventy configuration
// Docs: https://www.11ty.dev/docs/config/

export default function (eleventyConfig) {
  // Copy static assets to the output folder unchanged
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");

  return {
    dir: {
      input: "src",
      output: "_site",
    },
    // Process .html pages with Nunjucks so they can use layouts and variables
    htmlTemplateEngine: "njk",
  };
}