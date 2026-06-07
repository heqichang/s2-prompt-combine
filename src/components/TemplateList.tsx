import { useState } from "react";
import type { Template } from "../types";
import "./TemplateList.css";

interface TemplateListProps {
  templates: Template[];
  selectedId: number | null;
  onSelect: (template: Template) => void;
  onDelete: (id: number) => void;
  onNew: () => void;
}

export default function TemplateList({
  templates,
  selectedId,
  onSelect,
  onDelete,
  onNew,
}: TemplateListProps) {
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const handleDeleteClick = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setDeleteConfirmId(id);
  };

  const handleConfirmDelete = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    onDelete(id);
    setDeleteConfirmId(null);
  };

  const handleCancelDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDeleteConfirmId(null);
  };

  const sortedTemplates = [...templates].sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );

  return (
    <div className="template-list">
      <div className="template-list-header">
        <h2>我的模板</h2>
        <button className="new-template-btn" onClick={onNew}>
          + 新建
        </button>
      </div>
      <div className="template-list-content">
        {sortedTemplates.length === 0 ? (
          <div className="empty-state">暂无模板</div>
        ) : (
          <ul className="template-items">
            {sortedTemplates.map((template) => (
              <li
                key={template.id}
                className={`template-item ${selectedId === template.id ? "active" : ""}`}
                onClick={() => onSelect(template)}
              >
                <div className="template-item-info">
                  <span className="template-item-name">{template.name}</span>
                  <span className="template-item-date">
                    {new Date(template.updated_at).toLocaleDateString("zh-CN")}
                  </span>
                </div>
                {deleteConfirmId === template.id ? (
                  <div className="delete-confirm" onClick={(e) => e.stopPropagation()}>
                    <button
                      className="confirm-btn"
                      onClick={(e) => handleConfirmDelete(e, template.id)}
                    >
                      确认
                    </button>
                    <button className="cancel-btn" onClick={handleCancelDelete}>
                      取消
                    </button>
                  </div>
                ) : (
                  <button
                    className="delete-btn"
                    onClick={(e) => handleDeleteClick(e, template.id)}
                    aria-label="删除模板"
                  >
                    ×
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
