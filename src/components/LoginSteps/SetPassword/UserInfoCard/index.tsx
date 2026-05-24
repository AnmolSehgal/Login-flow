import type { AccountType } from "../../../../utils/constants";
import { maskEmail } from "../../../../utils/functions";
import "./UserInfoCard.scss";

const UserInfo = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="user-info-card__content__item">
      <div className="user-info-card__content__item__label">{label}:</div>
      <div className="user-info-card__content__item__value">{value}</div>
    </div>
  );
};

const UserInfoCard = ({
  email,
  name,
  phoneNumber,
  extensionCode,
  accountType,
}: {
  email: string;
  name: string;
  phoneNumber: string | number;
  extensionCode: string | number;
  accountType: AccountType;
}) => {
  return (
    <div className="user-info-card">
      <div className="user-info-card__content">
        <UserInfo label="Account Type" value={accountType} />
        <UserInfo label="Email" value={maskEmail(email)} />
        <UserInfo label="Name" value={name} />
        <UserInfo
          label="Phone Number"
          value={`${extensionCode} ${phoneNumber}`}
        />
      </div>
    </div>
  );
};

export default UserInfoCard;
