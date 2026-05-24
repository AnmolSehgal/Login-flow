import { useEffect } from "react";
import Button from "../Button";
import "./Step.scss";

//let's make title as react Node

type StepProps = {
  title: React.ReactNode;
  children: React.ReactNode;
  onNext?: () => void;
  onBack?: () => void;
};
const Step = ({
  title,
  children,
  onNext = () => {},
  onBack = () => {},
}: StepProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || event.isComposing || event.defaultPrevented) {
        return;
      }

      if (document.querySelector('.modal[data-open="true"]')) {
        return;
      }

      const target = event.target;
      if (target instanceof HTMLElement) {
        const shouldKeepNativeBehavior =
          target.isContentEditable ||
          !!target.closest("button, select, textarea, a, [role='button']");

        if (shouldKeepNativeBehavior) {
          return;
        }
      }

      event.preventDefault();
      onNext();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onNext]);

  return (
    <div className="step_container">
      <div className="step_content_container">
        <div className="step_title">{title}</div>
        <div className="step_content">{children}</div>
      </div>

      <div className="step_actions">
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button variant="primary" onClick={onNext}>
          Continue
        </Button>
      </div>
    </div>
  );
};

export default Step;
