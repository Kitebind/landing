import { hydrateRoot, createRoot } from "react-dom/client";
// The page stylesheet first, so its layer order comes before the kit's CSS.
import "./index.css";
import { route } from "./app";

const root = document.getElementById("root")!;
const { node } = route(location.pathname);
if (root.firstElementChild) hydrateRoot(root, node);
else createRoot(root).render(node); // dev server: nothing rendered ahead of time
