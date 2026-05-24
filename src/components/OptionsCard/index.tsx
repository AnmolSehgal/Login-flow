import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import "./OptionsCard.scss";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons/faCircleCheck";

type OptionCardProps = {
  id: string;
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
  isSelected: boolean;
};

export type OptionsCardProps = {
  options: {
    id: string;
    title: string;
    icon: React.ReactNode;
  }[];
  selectedId: string;
  onSelect?: (id: string) => void;
};

const OptionCard = ({ title, icon, onClick, isSelected }: OptionCardProps) => {
  return (
    <button
      type="button"
      className="option-card"
      onClick={onClick}
      aria-pressed={isSelected}
      data-selected={isSelected}
    >
      <div className="option-card__content">
        {icon && <div className="option-card__icon">{icon}</div>}
        <div className="option-card__title">{title}</div>
      </div>
      {isSelected && (
        <div className="option-card__selected">
          <FontAwesomeIcon
            icon={faCircleCheck}
            style={{ height: "28px", width: "28px" }}
          />
        </div>
      )}
    </button>
  );
};

const OptionsCard = ({ options, selectedId, onSelect }: OptionsCardProps) => {
  const [selectedOption, setSelectedOption] = useState<string>(selectedId);
  return (
    <div className="options-list">
      {options.map((option) => (
        <OptionCard
          key={option.id}
          id={option.id}
          title={option.title}
          icon={option.icon}
          isSelected={selectedOption === option.id}
          onClick={() => {
            setSelectedOption(option.id);
            onSelect?.(option.id);
          }}
        />
      ))}
    </div>
  );
};

export default OptionsCard;
