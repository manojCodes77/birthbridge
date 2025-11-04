import React from "react";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  icon?: ReactNode;
  variant?: "default" | "highlight" | "success" | "warning" | "danger";
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  title,
  icon,
  variant = "default",
}) => {
  const variantClasses = {
    default: "bg-white border border-gray-200 shadow-sm hover:shadow-lg",
    highlight:
      "bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 shadow-sm",
    success:
      "bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 shadow-sm",
    warning:
      "bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 shadow-sm",
    danger:
      "bg-gradient-to-br from-red-50 to-pink-50 border border-red-200 shadow-sm",
  };

  return (
    <div
      className={`${variantClasses[variant]} rounded-xl p-6 transition-all duration-300 ${className}`}
    >
      {(title || icon) && (
        <div className="flex items-center gap-3 mb-4">
          {icon && <div className="text-2xl">{icon}</div>}
          {title && (
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
