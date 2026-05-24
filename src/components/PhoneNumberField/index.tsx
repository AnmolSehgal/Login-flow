import { useState } from "react";
import { COUNTRY_CODES } from "../../utils/constants";
import Dropdown from "../Dropdown";
import Input from "../Input";
import "./PhoneNumberField.scss";

// add all the country codes here

type PhoneNumberFieldProps = {
  extensionCode?: string;
  phoneNumber?: string;
  onChange: (countryCode: string, phoneNumber: string) => void;
};

const PhoneNumberField = ({
  extensionCode,
  phoneNumber,
  onChange,
}: PhoneNumberFieldProps) => {
  const [countryCode, setCountryCode] = useState<string>(
    extensionCode || COUNTRY_CODES[0].value,
  );
  const [mobileNumber, setMobileNumber] = useState<string>(phoneNumber || "");

  return (
    <>
      <div className="phone-number-field">
        {/* // add asterisk to the label */}
        <label className="label-text-m">
          Mobile Number{" "}
          <span aria-hidden="true" style={{ color: "#FF7C52" }}>
            *
          </span>
        </label>
        <div className="phone-number-field__input-container">
          <Dropdown
            name="phone-number-field"
            id="phone-number-field"
            ariaLabel="Phone Number"
            options={COUNTRY_CODES.map((country) => ({
              value: country.value,
              label: `${country.flag} ${country.value}`,
            }))}
            onChange={(value) => {
              setCountryCode(value);
              onChange(value, mobileNumber);
            }}
          />
          {/* // it should only allow numbers and max length should be 10s */}
          <Input
            name="phone-number-field"
            id="phone-number-field"
            aria-label="Phone Number"
            type="text"
            value={mobileNumber}
            inputMode="numeric"
            maxLength={10}
            minLength={10}
            placeholder="Enter your mobile number"
            className="phone-number-field__input-field"
            onChange={(e) => {
              const value = e.target.value.replace(/[^0-9]/g, "");
              setMobileNumber(value);
              onChange(countryCode, value);
            }}
            hideErrorMessage={true}
          />
        </div>
      </div>
    </>
  );
};

export default PhoneNumberField;
