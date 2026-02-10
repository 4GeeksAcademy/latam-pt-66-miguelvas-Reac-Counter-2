import React from "react";
import ReactDOM from "react-dom/client";
import Counter from "./components/Counter";

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";

// index.css'
import "../styles/index.css";

let segundos = 0;

const root = ReactDOM.createRoot(document.getElementById("root"));

setInterval(() => {
  segundos++;
  root.render(
    <React.StrictMode>
      <Counter segundos={segundos} />
    </React.StrictMode>,
  );
}, 1000);
