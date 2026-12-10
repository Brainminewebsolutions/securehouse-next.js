// Strips comments and indentation from inline <style> strings so the source can
// stay documented without shipping that text in every page's HTML.
export function minCss(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").trim();
}
