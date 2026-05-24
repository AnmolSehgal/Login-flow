import "./LoginLayout.scss";
import UserAccountType from "../../LoginSteps/UserAccountType";
import SetPassword from "../../LoginSteps/SetPassword";
import { AccountStepupFlow } from "../../AccountStepupFlow";
import OTPVerification from "../../LoginSteps/OTPVerification";
import MobileVerification from "../../LoginSteps/MobileVerification";
import EmailVerification from "../../LoginSteps/EmailVerification";
import UserInfo from "../../LoginSteps/UserInfo";

const initialStep = {
  component: UserAccountType,
};
const steps = [
  {
    component: MobileVerification,
  },
  {
    component: OTPVerification,
  },
  {
    component: EmailVerification,
  },
  {
    component: UserInfo,
  },
  {
    component: SetPassword,
  },
];

const LoginLayout = () => {
  return (
    <div className="login-layout">
      <div className="hero-section">
        <div className="hero-section__content">
          <p className="text-l font-weight-light">Let’s get started</p>
          <h1>Create your account</h1>
          <p className="text-xs">Follow the steps to create your account</p>
        </div>
        <div className="hero-section__image">
          <img src="/hero_image.png" alt="Login Layout" />
        </div>
      </div>
      <div className="login-layout__content">
        <AccountStepupFlow steps={steps} initialStep={initialStep} />
      </div>
    </div>
  );
};

export default LoginLayout;
