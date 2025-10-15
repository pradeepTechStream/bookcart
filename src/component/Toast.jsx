import React, { useEffect } from "react";

const toastStyle = {
  position: "fixed",
  top: "20px",
  right: "20px",
  padding: "10px 20px",
  borderRadius: "6px",
  color: "white",
  zIndex: 1000,
  boxShadow: "0 0 10px rgba(0,0,0,0.3)",
  transition: "opacity 0.5s",
};

export default function Toast({ message, type = "success", onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      style={{
        ...toastStyle,
        backgroundColor: type === "success" ? "green" : "red",
      }}
    >
      {message}
    </div>
  );
}
