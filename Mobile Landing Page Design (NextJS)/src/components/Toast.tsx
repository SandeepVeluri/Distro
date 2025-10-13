import { useEffect } from "react";

interface ToastProps {
  show: boolean;
  message: string;
  description?: string;
  type?: "success" | "warning" | "error" | "info";
  onClose: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function Toast({ show, message, description, type = "info", onClose, action }: ToastProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  const iconMap = {
    success: "bi-check-circle-fill",
    warning: "bi-exclamation-triangle-fill",
    error: "bi-x-circle-fill",
    info: "bi-info-circle-fill"
  };

  const bgColorMap = {
    success: "#22c55e",
    warning: "#f97316",
    error: "#ef4444",
    info: "#3b82f6"
  };

  return (
    <div className="toast-container position-fixed top-0 start-50 translate-middle-x p-3" style={{ zIndex: 9999 }}>
      <div className={`toast show`} role="alert" style={{ backgroundColor: bgColorMap[type], color: "white", minWidth: "300px" }}>
        <div className="toast-body d-flex align-items-start gap-2">
          <i className={`${iconMap[type]} flex-shrink-0`} style={{ fontSize: "1.25rem" }}></i>
          <div className="flex-grow-1">
            <div className="fw-semibold mb-1">{message}</div>
            {description && <div className="small opacity-90">{description}</div>}
          </div>
          {action && (
            <button className="btn btn-sm btn-light ms-2" onClick={action.onClick}>
              {action.label}
            </button>
          )}
          <button type="button" className="btn-close btn-close-white ms-2 flex-shrink-0" onClick={onClose}></button>
        </div>
      </div>
    </div>
  );
}
