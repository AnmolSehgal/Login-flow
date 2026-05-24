import "./Dropdown.scss";

type DropdownProps = {
  name: string;
  id: string;
  ariaLabel: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
};

function Dropdown({ name, id, ariaLabel, options, onChange }: DropdownProps) {
  return (
    <select
      className="dropdown"
      name={name}
      id={id}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={`${option.value}-${option.label}`} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default Dropdown;
