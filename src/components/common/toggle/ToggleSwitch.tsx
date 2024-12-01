import "./ToggleSwitch.css";

interface Props {
  checked: boolean;
  setChecked: () => void;
}

export const ToggleSwitch = ({ checked, setChecked }: Props) => {
  return (
    <label className="switch">
      <input checked={checked} onChange={setChecked} type="checkbox"></input>
      <span className="slider round"></span>
    </label>
  );
};
