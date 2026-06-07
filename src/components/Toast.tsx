import { useState, useEffect } from "react";
import "./Toast.css";

export interface ToastMessage {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

interface ToastProps {
  messages: ToastMessage[];
  onRemove: (id: number) => void;
}

export default function Toast({ messages, onRemove }: ToastProps) {
  return (
    <div className="toast-container">
      {messages.map((msg) => (
        <ToastItem key={msg.id} message={msg} onRemove={onRemove} />
      ))}
    </div>
  );
}

interface ToastItemProps {
  message: ToastMessage;
  onRemove: (id: number) => void;
}

function ToastItem({ message, onRemove }: ToastItemProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setIsVisible(true), 10);
    const timer2 = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onRemove(message.id), 300);
    }, 2500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [message.id, onRemove]);

  return (
    <div className={`toast toast-${message.type} ${isVisible ? "visible" : ""}`}>
      <span className="toast-icon">
        {message.type === "success" && "✓"}
        {message.type === "error" && "✕"}
        {message.type === "info" && "ℹ"}
      </span>
      <span className="toast-text">{message.message}</span>
    </div>
  );
}
