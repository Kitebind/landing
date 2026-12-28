import { hydrateRoot, createRoot } from "react-dom/client";
// The page stylesheet first, so its layer order comes before the kit's CSS.
import "./index.css";
import { Page } from "./page";

const root = document.getElementById("root")!;
if (root.firstElementChild) hydrateRoot(root, <Page />);
else createRoot(root).render(<Page />); // dev server: nothing rendered ahead of time
