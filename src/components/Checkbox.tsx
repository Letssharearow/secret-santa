import "./Checkbox.css";

interface Props {
  label: string;
  checked: boolean;
  toggle: () => void;
}

export const Checkbox = ({ label, checked, toggle }: Props) => {
  return (
    <div className="checkbox-container">
      <input
        className="checkbox"
        type="checkbox"
        checked={checked}
        onInput={toggle}
      ></input>
      <label>{label}</label>
    </div>
  );
};
