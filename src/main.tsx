import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App, ConfigProvider } from "antd";
import Test from "./Test";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider theme={{ zeroRuntime: true }}>
      <App>
        <Test />
      </App>
    </ConfigProvider>
  </StrictMode>
);
