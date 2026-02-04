import React from "react";
import App from "./App";
import ReactDOM, { createRoot } from 'react-dom/client';                                                         //(reactDOM is a libray which is responsible for rendaring the components or data  to ui)

createRoot(document.getElementById('root')).render( <App></App>)                                                               //(createRoot is a meathod whic is required for establish a connection b/w index.html and main.jsx, it is like a bridge connection )
                                                                                                              //(render is used to display jsx element , string ,components into ui) 