import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";
import { SecretSantaApp } from "./components/SecretSantaApp";

function App() {
  const [namesList, setNamesList] = useState<string[]>([]); // 'namesList' is an array of strings

  return (
    <div className="App">
      <SecretSantaApp />
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
