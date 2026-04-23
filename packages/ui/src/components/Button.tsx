import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
}

export function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false,
}: ButtonProps) {
  const baseStyles = {
    padding: "0.5rem 1rem",
    borderRadius: "0.375rem",
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    fontSize: "0.875rem",
    fontWeight: 500,
  };

  const variantStyles = {
    primary: { backgroundColor: "#2563eb", color: "white" },
    secondary: { backgroundColor: "#64748b", color: "white" },
    outline: {
      backgroundColor: "transparent",
      color: "#2563eb",
      border: "1px solid #2563eb",
    },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...baseStyles, ...variantStyles[variant] }}
    >
      {children}
    </button>
  );
}
