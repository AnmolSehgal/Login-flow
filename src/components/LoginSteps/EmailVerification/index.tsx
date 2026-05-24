import { useState } from "react";
import Input from "../../Input";
import Step from "../../Step";
import { useAccountStepupFlow } from "../../AccountStepupFlow/useAccountStepupFlow";
import { validateEmail } from "../../../utils/functions";

const EmailVerification = () => {
  const { dispatch } = useAccountStepupFlow();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  return (
    <Step
      title={<h2>What's your email?</h2>}
      onNext={() => {
        const validationError = validateEmail(email);
        if (validationError) {
          setError(validationError);
          return;
        }

        setError("");
        dispatch({ type: "SET_EMAIL", payload: email.trim() });
        dispatch({ type: "NEXT_STEP" });
      }}
      onBack={() => {
        dispatch({ type: "PREV_STEP" });
      }}
    >
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
        }}
        onBlur={(event) => {
          const validationError = validateEmail(event.target.value);
          if (validationError) {
            setError(validationError);
          } else {
            setError("");
          }
        }}
        error={error}
        required
      />
    </Step>
  );
};

export default EmailVerification;
