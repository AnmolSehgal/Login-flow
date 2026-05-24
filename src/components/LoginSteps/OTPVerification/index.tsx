import OTPField from "../../OTPField";
import Step from "../../Step";
import { useAccountStepupFlow } from "../../AccountStepupFlow/useAccountStepupFlow";
import { useEffect, useState } from "react";

import "./OTPVerification.scss";

const RESEND_OTP_INTERVAL = 30;

const OTPVerification = () => {
  const { dispatch } = useAccountStepupFlow();
  const [otp, setOtp] = useState("");
  const [isResendOTPLoading, setIsResendOTPLoading] = useState(false);
  const [timer, setTimer] = useState(RESEND_OTP_INTERVAL);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isResendOTPLoading) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            clearInterval(interval);
            setIsResendOTPLoading(false);
            return RESEND_OTP_INTERVAL;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isResendOTPLoading]);

  return (
    <Step
      title={<h2>OTP Verification</h2>}
      onNext={() => {
        if (otp.length !== 4) {
          setError("Please enter a valid 4 digit OTP");
          return;
        }
        if (
          !otp.split("").every((digit) => {
            return Number(digit) >= 0 && Number(digit) <= 9;
          })
        ) {
          setError("Please enter a valid OTP");
          return;
        }
        setError("");
        dispatch({
          type: "NEXT_STEP",
        });
      }}
      onBack={() => {
        dispatch({
          type: "PREV_STEP",
        });
      }}
    >
      <div className="otp-verification-container">
        <OTPField onChange={(value) => setOtp(value)} error={error} />

        {
          <p className="otp-verification-container__resend-otp">
            Didn't receive an OTP?{" "}
            {isResendOTPLoading ? (
              <p className="otp-verification-container__resend-otp-loading">
                Resend OTP in {timer} seconds
              </p>
            ) : (
              <button
                type="button"
                className="otp-verification-container__resend-otp-link"
                onClick={() => {
                  setIsResendOTPLoading(true);
                }}
              >
                Resend OTP
              </button>
            )}
          </p>
        }
      </div>
    </Step>
  );
};

export default OTPVerification;
