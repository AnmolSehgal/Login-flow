import { useId, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "./PasswordField.scss";

const PasswordField = ({
  label,
  helperText,
  validation,
  required = false,
  forceValidate = false,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  validation?: (value: string) => boolean;
  forceValidate?: boolean;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [hasBlurred, setHasBlurred] = useState(false);

  const shouldValidate = (hasBlurred || forceValidate) && !!validation;
  const isValid = !shouldValidate || validation!((props.value as string) ?? "");

  return (
    <div className="password-field">
      {label && (
        <label htmlFor={inputId} className="label-text-m font-weight-normal">
          {label} {required && <span aria-hidden="true">*</span>}
        </label>
      )}
      <div
        className="password-field__input-container"
        data-invalid={!isValid}
        onClick={() => {
          if (inputRef.current) {
            inputRef.current.focus();
          }
        }}
        onFocus={() => {
          if (inputRef.current) {
            inputRef.current.focus();
          }
        }}
      >
        <input
          ref={inputRef}
          id={inputId}
          type={showPassword ? "text" : "password"}
          {...props}
          onBlur={(e) => {
            setHasBlurred(true);
            props.onBlur?.(e);
          }}
          onFocus={(e) => {
            setHasBlurred(false);
            props.onFocus?.(e);
          }}
          aria-invalid={!isValid}
          aria-describedby={helperText ? `${inputId}-helper` : undefined}
        />
        <button
          type="button"
          aria-label={showPassword ? "Hide password" : "Show password"}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? (
            <FontAwesomeIcon icon={faEyeSlash} />
          ) : (
            <FontAwesomeIcon icon={faEye} />
          )}
        </button>
      </div>
      {helperText && (
        <p
          id={`${inputId}-helper`}
          className="helper-text"
          data-input-value-invalid={!isValid}
        >
          {helperText}
        </p>
      )}
    </div>
  );
};

export default PasswordField;
