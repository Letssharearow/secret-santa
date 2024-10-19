import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";
import { SecretSantaApp } from "./components/SecretSantaApp";

function runThroughPermutationsSkipShifts<T>(array: Array<T>) {
  const result: Array<Array<T>> = [];
  const stack: Array<{ array: Array<any>; index: number }> = [];

  stack.push({ array: [...array], index: 0 });

  while (stack.length > 0) {
    const { array, index } = stack.pop()!;

    if (index === array.length) {
      result.push([...array]);
      continue;
    }

    for (let i = index; i < array.length; i++) {
      const newArray = [...array];
      [newArray[index], newArray[i]] = [newArray[i], newArray[index]]; // swap

      stack.push({ array: newArray, index: index + 1 });
    }
  }

  return result;
}

function App() {
  const [namesList, setNamesList] = useState<string[]>([]); // 'namesList' is an array of strings

  const array = [1, 2, 3];
  const permutations = runThroughPermutationsSkipShifts(array);
  console.log(permutations);

  return (
    <div className="App">
      <SecretSantaApp />
    </div>
  );
}

export default App;
