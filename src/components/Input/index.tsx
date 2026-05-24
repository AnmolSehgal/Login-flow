import { useId, useRef } from "react";
import "./Input.scss";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  helperText?: string;
  hideErrorMessage?: boolean;
};

const Input = ({
  label,
  error,
  helperText,
  required,
  hideErrorMessage = false,
  ...rest
}: InputProps) => {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const labelId = `${inputId}-label`;
  const errorId = `${inputId}-error`;
  const helperTextId = `${inputId}-helper-text`;
  return (
    <div
      className={`input-wrapper ${rest.className}`}
      onFocus={() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }}
      onClick={() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }}
    >
      {label && (
        <label className="label-text-l" htmlFor={inputId} id={labelId}>
          {label}{" "}
          {required && (
            <span className="required-asterisk" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="input-container">
        <input
          ref={inputRef}
          id={inputId}
          {...rest}
          className="input"
          aria-labelledby={labelId}
          aria-describedby={errorId}
          aria-invalid={!!error}
        />
      </div>
      {!hideErrorMessage && (
        <p className="error-message" id={errorId}>
          {error ? error : null}
        </p>
      )}
      {helperText && <p id={helperTextId}>{helperText}</p>}
    </div>
  );
};
export default Input;
