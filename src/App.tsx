import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";
import { SecretSantaApp } from "./components/SecretSantaApp";

function swap(array: Array<any>, index: number, j: number) {
  [array[index], array[j]] = [array[j], array[index]];
}

interface StackFrame {
  index: number;
  i: number;
  length: number;
}

export function runThroughPermutationsSkipShifts<T>(
  array: Array<T>
): Array<Array<T>> {
  const result: Array<Array<T>> = [];
  const stack: StackFrame[] = [];
  let index = 0;
  let i = 0;
  let length = 3;

  while (true) {
    if (index === array.length) {
      result.push([...array]);
      console.log("array JULI_FILTER", array);
      if (stack.length === 0) break;
      const frame = stack.pop()!;
      index = frame.index;
      i = frame.i;
      length = frame.length;
      swap(array, index, i);
      i++;
    } else if (i < length) {
      swap(array, index, i);
      stack.push({ index, i, length });
      index++;
      i = index;
    } else if (stack.length > 0) {
      const frame = stack.pop()!;
      index = frame.index;
      i = frame.i;
      length = frame.length;
      swap(array, index, i);
      i++;
    } else {
      break;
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
