import { useState } from "react";
import antithesisLogo from "./assets/bugs/02-03 antithesis mark_ BW dark.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://antithesis.com" target="_blank">
          <img
            src={antithesisLogo}
            className="logo antithesis"
            alt="Antithesis logo"
          />
        </a>
      </div>
      <h1>Antithesis Games</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  );
}

export default App;
