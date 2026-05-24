import { useContext } from "react";
import { AccountStepupFlowContext } from "./AccountStepupFlowContext";

export const useAccountStepupFlow = () => {
  const context = useContext(AccountStepupFlowContext);
  if (!context) {
    throw new Error(
      "useAccountStepupFlow must be used within AccountStepupFlow",
    );
  }
  return context;
};
