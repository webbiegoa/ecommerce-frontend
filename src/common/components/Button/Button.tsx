import * as React from "react";

/** Wrapper so you can swap shadcn/ui Button internally later without changing callsites */
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({ variant = "primary", className = "", ...rest }: Props) {
  const base = "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition";
  const styles =
    variant === "primary"
      ? "bg-black text-white hover:opacity-90"
      : "bg-transparent text-black border border-neutral-300 hover:bg-neutral-50";
  return <button className={`${base} ${styles} ${className}`} {...rest} />;
}

export default Button;
