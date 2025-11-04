import React from "react";
import type { ReactNode } from "react";

interface AlertProps {
  type: "success" | "error" | "warning" | "info";
  title?: string;
  message: string;
  icon?: ReactNode;
  onClose?: () => void;
  dismissible?: boolean;
}

const Alert: React.FC<AlertProps> = ({
  type,
  title,
  message,
  icon,
  onClose,
  dismissible = true,
}) => {
  const typeStyles = {
    success: {
      container:
        "bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500",
      icon: "🎉",
      title: "text-green-900",
      message: "text-green-700",
    },
    error: {
      container:
        "bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500",
      icon: "❌",
      title: "text-red-900",
      message: "text-red-700",
    },
    warning: {
      container:
        "bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500",
      icon: "⚠️",
      title: "text-amber-900",
      message: "text-amber-700",
    },
    info: {
      container:
        "bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500",
      icon: "ℹ️",
      title: "text-blue-900",
      message: "text-blue-700",
    },
  };

  const style = typeStyles[type];

  return (
    <div
      className={`${style.container} rounded-lg p-4 flex items-start gap-4 shadow-sm`}
    >
      <div className="text-2xl shrink-0">{icon || style.icon}</div>
      <div className="flex-1">
        {title && <h4 className={`font-bold ${style.title} mb-1`}>{title}</h4>}
        <p className={`text-sm ${style.message}`}>{message}</p>
      </div>
      {dismissible && onClose && (
        <button
          onClick={onClose}
          className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert;
