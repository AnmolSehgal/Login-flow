import { useRef, useState } from "react";
import "./OTPField.scss";

const OTP_LENGTH = 4;

type OTPFieldProps = {
  onChange: (value: string) => void;
  error?: string;
};
const OTPField = ({ onChange, error }: OTPFieldProps) => {
  const [otp, setOtp] = useState<string[]>(() => {
    return Array.from({ length: OTP_LENGTH }, () => "");
  });
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  return (
    <div className="otp-field-container">
      <label className="label-text-s" htmlFor="otp-field">
        An OTP has been sent to your mobile number
      </label>
      <div className="otp-field">
        {Array.from({ length: OTP_LENGTH }).map((_, index) => (
          <input
            name={`otp-${index}`}
            id={`otp-${index}`}
            aria-label={`OTP field ${index + 1}`}
            key={index}
            type="text"
            inputMode="numeric"
            maxLength={1}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            value={otp[index]}
            onFocus={(e) => {
              const len = e.target.value.length;
              e.target.setSelectionRange(0, len);
            }}
            onClick={(e) => {
              const len = e.currentTarget.value.length;
              e.currentTarget.setSelectionRange(0, len);
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && otp[index] === "" && index > 0) {
                inputRefs.current[index - 1]?.focus();
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                if (index < OTP_LENGTH - 1) {
                  inputRefs.current[index + 1]?.focus();
                } else {
                  const lastRef = inputRefs.current[OTP_LENGTH - 1];
                  if (lastRef) lastRef.setSelectionRange(0, lastRef.value.length);
                }
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                if (index > 0) {
                  inputRefs.current[index - 1]?.focus();
                } else {
                  const firstRef = inputRefs.current[0];
                  if (firstRef) firstRef.setSelectionRange(0, firstRef.value.length);
                }
              }
            }}
            onChange={(e) => {
              const raw = e.target.value;
              const digit = raw.replace(/\D/g, "").slice(-1);
              const newOtp = [...otp];
              newOtp[index] = digit;
              setOtp(newOtp);
              onChange(newOtp.join(""));
              if (digit && index < OTP_LENGTH - 1) {
                inputRefs.current[index + 1]?.focus();
              }
            }}
          />
        ))}
      </div>
      {error && <p className="otp-field-container__error-message">{error}</p>}
    </div>
  );
};

export default OTPField;
