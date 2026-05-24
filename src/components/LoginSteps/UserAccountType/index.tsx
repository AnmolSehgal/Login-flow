import OptionsCard from "../../OptionsCard";
import Step from "../../Step";
import { AccountType as AccountTypeEnum } from "../../../utils/constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase, faUser } from "@fortawesome/free-solid-svg-icons";
import { useAccountStepupFlow } from "../../AccountStepupFlow/useAccountStepupFlow";
import { useState } from "react";
import "./UserAccountType.scss";

const options = [
  {
    id: AccountTypeEnum.PERSONAL,
    title: "Personal",
    icon: <FontAwesomeIcon icon={faUser} type="regular" />,
  },
  {
    id: AccountTypeEnum.BUSINESS,
    title: "Business",
    icon: <FontAwesomeIcon icon={faBriefcase} />,
  },
];

const UserAccountType = () => {
  const { dispatch } = useAccountStepupFlow();
  const [selectedAccountType, setSelectedAccountType] =
    useState<AccountTypeEnum>(AccountTypeEnum.PERSONAL);
  return (
    <Step
      title={
        <p className="account-type_title">
          To join us tell us{" "}
          <span className="font-weight-bold">what type of account</span> you are
          opening
        </p>
      }
      onNext={() => {
        dispatch({
          type: "SET_ACCOUNT_TYPE",
          payload: selectedAccountType,
        });
        dispatch({
          type: "NEXT_STEP",
        });
      }}
    >
      <div>
        <OptionsCard
          options={options}
          selectedId={selectedAccountType}
          onSelect={(id) => setSelectedAccountType(id as AccountTypeEnum)}
        />
      </div>
    </Step>
  );
};

export default UserAccountType;
