import type { AccountType } from "../../utils/constants";

export type AccountStepupFlowState = {
  accountType: AccountType;
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  extensionCode: string;
  currentStep: number;
};

export type ActionsForStepFlow =
  | {
      type: "SET_ACCOUNT_TYPE";
      payload: AccountType;
    }
  | {
      type: "SET_PERSONAL_INFO";
      payload: {
        firstName: string;
        lastName: string;
      };
    }
  | {
      type: "SET_EMAIL";
      payload: string;
    }
  | {
      type: "SET_PASSWORD";
      payload: string;
    }
  | {
      type: "SET_PHONE_NUMBER";
      payload: {
        countryCode: string;
        phoneNumber: string;
      };
    }
  | {
      type: "NEXT_STEP";
    }
  | {
      type: "PREV_STEP";
    }
  | {
      type: "HIT_RESET";
    };
export type Step = {
  component: React.ComponentType;
};

export type AuthStepupFlowProps = {
  steps: Step[];
  initialStep: Step | null;
};
