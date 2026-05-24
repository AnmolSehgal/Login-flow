import "./Button.scss";

export type ButtonProps = {
  variant?: "primary" | "secondary" | "tertiary";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ children, variant = "primary", ...props }: ButtonProps) => {
  return (
    <button className="button" data-variant={variant} {...props}>
      {children}
    </button>
  );
};

export default Button;
