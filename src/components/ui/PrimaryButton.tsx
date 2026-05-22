import { type ButtonHTMLAttributes } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function PrimaryButton({
  className = "",
  children,
  ...props
}: PrimaryButtonProps) {
  return (
    <button type="button" className={`btn-primary ${className}`} {...props}>
      {children}
    </button>
  );
}
