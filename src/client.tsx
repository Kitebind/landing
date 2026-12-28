import { hydrateRoot, createRoot } from "react-dom/client";
import { Page } from "./page";
import "./index.css";

const root = document.getElementById("root")!;
if (root.firstElementChild) hydrateRoot(root, <Page />);
else createRoot(root).render(<Page />); // dev server: nothing rendered ahead of time
