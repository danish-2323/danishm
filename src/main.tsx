import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/main.css";

// No StrictMode: feature hooks attach DOM listeners/animations migrated from
// the single-file build and are not idempotent under double-effect invocation.
createRoot(document.getElementById("root")!).render(<App />);
