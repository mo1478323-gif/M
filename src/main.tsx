// import { StrictMode } from 'react'
// import React from "react";
// import ReactDOM from "react-dom/client"
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'
// import { BrowserRouter } from "react-router-dom";
// import { store } from './utils/redux.ts';
// import { Provider } from 'react-redux';
// import "bootstrap/dist/css/bootstrap.min.css"

// ReactDOM.createRoot(document.getElementById('root')!).render(
//   <Provider store={store}>
//     <BrowserRouter>
//       <App />

//     </BrowserRouter>
//   </Provider>,

// )
//////////////////////////////////////////////////////////////////////////////////////
// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";
// import "./App.css";
// import { Provider } from "react-redux";
// import { store } from "./store/store";
// import { BrowserRouter } from "react-router-dom";

// ReactDOM.createRoot(document.getElementById("root")!).render(
//   <Provider store={store}>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </Provider>
// );



import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);