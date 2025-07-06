import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary";
}

export const Button = ({ variant = "default", ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      className={`px-4 py-2 rounded ${
        variant === "default" ? "bg-black text-white" : "bg-gray-200 text-black"
      }`}
    />
  );
};
