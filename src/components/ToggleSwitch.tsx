import React from "react";

interface ToggleSwitchProps {
  isFullCircle: boolean;
  onToggle: () => void;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  isFullCircle,
  onToggle,
}) => {
  return (
    <div className="toggle-switch">
      <label>
        Full Circle Secret Santa
        <input type="checkbox" checked={isFullCircle} onChange={onToggle} />
      </label>
    </div>
  );
};
