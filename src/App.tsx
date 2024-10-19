import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";
import { SecretSantaApp } from "./components/SecretSantaApp";

function App() {
  const [namesList, setNamesList] = useState<string[]>([]); // 'namesList' is an array of strings

  return (
    <div className="App">
      <SecretSantaApp />
    </div>
  );
}

export default App;
