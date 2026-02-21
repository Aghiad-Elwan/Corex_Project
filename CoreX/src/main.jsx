import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { ProjectsProvider } from "./context/ProjectsContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ProjectsProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ProjectsProvider>
  </React.StrictMode>
);
