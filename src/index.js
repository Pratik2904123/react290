import React from "react";
import ReactDOM from "react-dom";
import pie, { doublePI, triplePI } from "./math.js";
ReactDOM.render(
  <ul>
    <li>{pie}</li>
    <li>{doublePI()}</li>
    <li>{triplePI()}</li>
  </ul>,
  document.getElementById("root")
);
