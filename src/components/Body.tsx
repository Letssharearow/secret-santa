import "./Body.css";
import { NamesInput } from "./features/NamesInput";
import { Restrictions } from "./features/Restrictions/Restrictions";
import { Output } from "./Output";

export const Body: React.FC = () => {
  return (
    <>
      <NamesInput></NamesInput>
      <Restrictions></Restrictions>
      <Output></Output>
    </>
  );
};
