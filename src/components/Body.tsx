import "./Body.css";
import { NamesInput } from "./features/names-input/NamesInput";
import { Restrictions } from "./features/restrictions/Restrictions";
import { Output } from "./features/output/Output";

export const Body: React.FC = () => {
  return (
    <>
      <NamesInput></NamesInput>
      <Restrictions></Restrictions>
      <Output></Output>
    </>
  );
};
