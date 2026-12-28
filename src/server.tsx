import { renderToString } from "react-dom/server";
import { route } from "./app";

/** The page for a path, rendered to HTML, with its status, title and description. */
export function render(path: string) {
  const { node, ...meta } = route(path);
  return { ...meta, html: renderToString(node) };
}
export { document } from "./document";
