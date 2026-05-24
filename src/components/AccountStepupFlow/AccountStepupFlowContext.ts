import { createContext, type Dispatch } from "react";
import type { ActionsForStepFlow, AccountStepupFlowState } from "./type";

export const AccountStepupFlowContext = createContext<{
  state: AccountStepupFlowState;
  dispatch: Dispatch<ActionsForStepFlow>;
} | null>(null);
