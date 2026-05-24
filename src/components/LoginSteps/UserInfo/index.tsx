import { useState } from "react";
import Input from "../../Input";
import Step from "../../Step";
import { useAccountStepupFlow } from "../../AccountStepupFlow/useAccountStepupFlow";

const UserInfo = () => {
  const { dispatch } = useAccountStepupFlow();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");

  return (
    <Step
      title={<h2>What's your name?</h2>}
      onNext={() => {
        if (!firstName) {
          setError("First name is required");
          return;
        } else {
          setError("");
        }
        dispatch({
          type: "SET_PERSONAL_INFO",
          payload: {
            firstName: firstName,
            lastName: lastName || "",
          },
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
      <>
        <Input
          label="First Name"
          placeholder="First Name"
          className="input-first-name"
          value={firstName}
          onChange={(event) => {
            setFirstName(event.target.value);
          }}
          error={error}
        />
        <Input
          label="Last Name"
          placeholder="Last Name"
          className="input-last-name"
          value={lastName}
          onChange={(event) => {
            setLastName(event.target.value);
          }}
        />
      </>
    </Step>
  );
};

export default UserInfo;
