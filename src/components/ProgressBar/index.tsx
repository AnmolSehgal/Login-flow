import { useMemo } from "react";
import "./ProgressBar.scss";

type ProgressBarProps = {
  currentStep: number;
  totalSteps: number;
  className?: string;
};

const ProgressBar = ({
  currentStep,
  totalSteps,
  className,
}: ProgressBarProps) => {
  const progress = useMemo(() => {
    return (currentStep / totalSteps) * 100;
  }, [currentStep, totalSteps]);
  return (
    <div
      className={`progress-bar ${className || ""}`}
      data-current-step={currentStep}
    >
      <div
        className="progress-bar__progress"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ProgressBar;
