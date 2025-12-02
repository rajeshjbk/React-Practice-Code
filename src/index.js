import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";

import { ControlledDemo } from "./components/controlled-demo/controlled-demo";
import { ConditionalRendering } from "./components/conditional-rendering/conditional-rendering";
import { FakeStore } from "./components/fakestore/fakestore";
import { ReducerDemo } from "./components/reducer-demo/reducer-demo";
import { StorageDemo } from "./components/storage-demo/storage-demo";
import { RegisterUser } from "./class-component/register-user";
import { RegisterUser1 } from "./class-component/formik-demo";
import { FakestoreIndex } from "./fakestore/fakestore-index";
import { CookiesProvider } from "react-cookie";
import { AddCategory } from "./video-library/add-category";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <CookiesProvider>
      <AddCategory />
    </CookiesProvider>
  </React.StrictMode>
);
