import { useState } from "react";
import "./PreviewPanel.css";

interface PreviewPanelProps {
  content: string;
}

export default function PreviewPanel({ content }: PreviewPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("复制失败:", err);
    }
  };

  return (
    <div className="preview-panel">
      <div className="preview-panel-header">
        <h2>合成结果</h2>
        <button
          className={`copy-btn ${copied ? "copied" : ""}`}
          onClick={handleCopy}
          disabled={!content}
        >
          {copied ? "已复制 ✓" : "一键复制"}
        </button>
      </div>
      <div className="preview-panel-content">
        <pre className="preview-text">{content || "模板内容为空"}</pre>
      </div>
    </div>
  );
}
