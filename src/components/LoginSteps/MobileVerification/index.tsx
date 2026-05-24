import { useState } from "react";
import { useAccountStepupFlow } from "../../AccountStepupFlow/useAccountStepupFlow";
import PhoneNumberField from "../../PhoneNumberField";
import Step from "../../Step";
import {
  validateCountryCode,
  validatePhoneNumber,
} from "../../../utils/functions";

const MobileVerification = () => {
  const { state, dispatch } = useAccountStepupFlow();
  const [phoneNumberState, setPhoneNumberState] = useState({
    countryCode: state.extensionCode,
    phoneNumber: state.phoneNumber,
  });
  const [error, setError] = useState("");

  return (
    <Step
      title={<h2>Mobile Verification</h2>}
      onNext={() => {
        if (!validateCountryCode(phoneNumberState.countryCode)) {
          setError("Please select a valid country code.");
          return;
        }
        if (!validatePhoneNumber(phoneNumberState.phoneNumber)) {
          setError("Please enter a valid 10-digit phone number.");
          return;
        }
        setError("");
        dispatch({
          type: "SET_PHONE_NUMBER",
          payload: phoneNumberState,
        });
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
      <PhoneNumberField
        extensionCode={state.extensionCode}
        phoneNumber={state.phoneNumber}
        onChange={(countryCode, phoneNumber) => {
          setError("");
          setPhoneNumberState({
            countryCode,
            phoneNumber,
          });
        }}
      />
      {error && (
        <p role="alert" style={{ color: "var(--color-error, #d32f2f)", marginTop: "4px", fontSize: "0.8rem" }}>
          {error}
        </p>
      )}
    </Step>
  );
};

export default MobileVerification;
