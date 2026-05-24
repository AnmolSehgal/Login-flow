import Step from "../../Step";
import { useAccountStepupFlow } from "../../AccountStepupFlow/useAccountStepupFlow";
import { useState } from "react";
import PasswordField from "../../PasswordField/PasswordField";
import "./SetPassword.scss";
import Modal from "../../Modal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import UserInfoCard from "./UserInfoCard";
import Button from "../../Button";

const passwordValidation = (password: string) => {
  if (password.length < 6) {
    return false;
  }
  return true;
};

const confirmPasswordValidation = (
  password: string,
  confirmPassword: string,
) => {
  if (password !== confirmPassword) {
    return false;
  }
  return true;
};

const SetPassword = () => {
  const { state, dispatch } = useAccountStepupFlow();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const { email, name, phoneNumber, extensionCode, accountType } = state;

  return (
    <Step
      title={<h2>Create Password for your account</h2>}
      onNext={() => {
        setHasSubmitted(true);
        if (
          !(
            passwordValidation(password) &&
            confirmPasswordValidation(password, confirmPassword)
          )
        ) {
          return;
        }
        dispatch({
          type: "SET_PASSWORD",
          payload: password,
        });
        setIsModalOpen(true);
      }}
      onBack={() => {
        dispatch({
          type: "PREV_STEP",
        });
      }}
    >
      <div className="password-fields-container">
        <PasswordField
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          placeholder="Enter your password"
          helperText="Password must be at least 6 characters long"
          validation={passwordValidation}
          forceValidate={hasSubmitted}
        />
        <PasswordField
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
          }}
          placeholder="Confirm your password"
          helperText="Both passwords must match"
          validation={(value) => confirmPasswordValidation(password, value)}
          forceValidate={hasSubmitted}
        />
      </div>
      <Modal open={isModalOpen} ariaLabel="Account created successfully">
        <div className="modal-content__container">
          <div className="modal-content__body">
            <div className="modal-content__header">
              <FontAwesomeIcon icon={faCircleCheck} style={{ fontSize: 48 }} />
              <h2>You are all set!</h2>
              <p>Your account has been created successfully</p>
            </div>

            <UserInfoCard
              email={email}
              name={name}
              phoneNumber={phoneNumber}
              extensionCode={extensionCode}
              accountType={accountType}
            />
            <div className="description-text">
              <FontAwesomeIcon icon={faShieldHalved} style={{ fontSize: 24 }} />
              <p>Your account is secured with bank-grade security</p>
            </div>
          </div>
          <Button
            variant="primary"
            onClick={() => {
              dispatch({
                type: "HIT_RESET",
              });
              setIsModalOpen(false);
            }}
          >
            Go To Dashboard
          </Button>
        </div>
      </Modal>
    </Step>
  );
};

export default SetPassword;
