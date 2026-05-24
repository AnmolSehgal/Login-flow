import { useMemo, useReducer } from "react";
import "./AccountStepupFlow.scss";
import { AccountType } from "../../utils/constants";
import { AccountStepupFlowContext } from "./AccountStepupFlowContext";
import type {
  AccountStepupFlowState,
  ActionsForStepFlow,
  AuthStepupFlowProps,
} from "./type";
import ProgressBar from "../ProgressBar";

const stepReducer = (
  state: AccountStepupFlowState,
  action: ActionsForStepFlow,
): AccountStepupFlowState => {
  switch (action.type) {
    case "SET_ACCOUNT_TYPE":
      return { ...state, accountType: action.payload };
    case "SET_PERSONAL_INFO":
      return {
        ...state,
        name: `${action.payload.firstName} ${action.payload.lastName}`.trim(),
      };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    case "SET_PASSWORD":
      return { ...state, password: action.payload };
    case "SET_PHONE_NUMBER":
      return {
        ...state,
        phoneNumber: action.payload.phoneNumber,
        extensionCode: action.payload.countryCode,
      };
    case "NEXT_STEP":
      return { ...state, currentStep: state.currentStep + 1 };
    case "PREV_STEP":
      return { ...state, currentStep: state.currentStep - 1 };
    case "HIT_RESET":
      return initialState;
    default:
      return state;
  }
};
const initialState: AccountStepupFlowState = {
  accountType: AccountType.PERSONAL,
  name: "",
  email: "",
  password: "",
  phoneNumber: "",
  extensionCode: "",
  currentStep: -1,
};
// let's create a context to pass the dispatch function to the steps

export const AccountStepupFlow = ({
  steps,
  initialStep = null,
}: AuthStepupFlowProps) => {
  const [state, dispatch] = useReducer(stepReducer, initialState);

  const StepComponent = useMemo(
    () =>
      state.currentStep < 0
        ? initialStep?.component
        : steps?.[state.currentStep]?.component,
    [steps, state.currentStep, initialStep],
  );

  return (
    <AccountStepupFlowContext.Provider value={{ state, dispatch }}>
      <div className="account-stepup-flow">
        <div className="account-stepup-flow__progress-bar">
          <ProgressBar
            className={state.currentStep < 0 ? "progress-bar-hidden" : ""}
            currentStep={state.currentStep + 1}
            totalSteps={steps.length}
          />
        </div>

        <div className="account-stepup-flow__content">
          {StepComponent && <StepComponent />}
        </div>
      </div>
    </AccountStepupFlowContext.Provider>
  );
};
