import React from "react";

const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
  
  const dialogStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
  };

  const onConfirmStyle = {
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
  };

export default function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  return (
    <div style={overlayStyle}>
      <div style={dialogStyle}>
        <h3>{title}</h3>
        <p>{message}</p>
        <div style={{ marginTop: "20px", textAlign: "right" }}>
          <button onClick={onCancel} style={{ marginRight: "10px" }}>Cancel</button>
          <button onClick={onConfirm} style={onConfirmStyle}>Confirm</button>
        </div>
      </div>
    </div>
  );
}
