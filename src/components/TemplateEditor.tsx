import "./TemplateEditor.css";

interface TemplateEditorProps {
  name: string;
  content: string;
  onNameChange: (name: string) => void;
  onContentChange: (content: string) => void;
  onSave: () => void;
}

export default function TemplateEditor({
  name,
  content,
  onNameChange,
  onContentChange,
  onSave,
}: TemplateEditorProps) {
  return (
    <div className="template-editor">
      <div className="template-editor-header">
        <h2>模板编辑</h2>
        <button className="save-btn" onClick={onSave}>
          保存
        </button>
      </div>
      <div className="template-editor-content">
        <div className="form-group">
          <label htmlFor="template-name">模板名称</label>
          <input
            id="template-name"
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="请输入模板名称"
          />
        </div>
        <div className="form-group">
          <label htmlFor="template-content">模板内容</label>
          <textarea
            id="template-content"
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            placeholder="请输入模板内容，使用 {{变量名}} 定义变量"
          />
        </div>
        <p className="variable-hint">提示：使用 {'{{变量名}}'} 定义变量，例如 {'{{name}}'}、{'{{topic}}'}</p>
      </div>
    </div>
  );
}
