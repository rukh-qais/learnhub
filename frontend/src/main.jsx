import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import AppRoutes from "./routes/AppRoutes.jsx";
createRoot(document.getElementById("root")).render(<BrowserRouter><AppRoutes /></BrowserRouter>);
