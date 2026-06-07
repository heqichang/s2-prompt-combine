import { useState, useEffect, useMemo, useCallback } from "react";
import { invoke } from "@tauri-apps/api/core";
import TemplateList from "./components/TemplateList";
import TemplateEditor from "./components/TemplateEditor";
import VariableInputs from "./components/VariableInputs";
import PreviewPanel from "./components/PreviewPanel";
import Toast, { type ToastMessage } from "./components/Toast";
import { parseVariables, renderTemplate } from "./utils/template";
import type { Template } from "./types";
import "./App.css";

function App() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<number | null>(null);
  const [templateName, setTemplateName] = useState("");
  const [templateContent, setTemplateContent] = useState("");
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessages, setToastMessages] = useState<ToastMessage[]>([]);

  const showToast = useCallback(
    (message: string, type: ToastMessage["type"] = "info") => {
      const id = Date.now() + Math.random();
      setToastMessages((prev) => [...prev, { id, message, type }]);
    },
    []
  );

  const removeToast = useCallback((id: number) => {
    setToastMessages((prev) => prev.filter((msg) => msg.id !== id));
  }, []);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      setIsLoading(true);
      const result = await invoke<Template[]>("list_templates");
      setTemplates(result);
    } catch (error) {
      console.error("加载模板列表失败:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const variables = useMemo(() => {
    return parseVariables(templateContent);
  }, [templateContent]);

  const previewContent = useMemo(() => {
    return renderTemplate(templateContent, variableValues);
  }, [templateContent, variableValues]);

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplateId(template.id);
    setTemplateName(template.name);
    setTemplateContent(template.content);
    setVariableValues({});
  };

  const handleNewTemplate = () => {
    setSelectedTemplateId(null);
    setTemplateName("");
    setTemplateContent("");
    setVariableValues({});
  };

  const handleSaveTemplate = async () => {
    if (!templateName.trim()) {
      showToast("请输入模板名称", "error");
      return;
    }

    try {
      if (selectedTemplateId !== null) {
        const updated = await invoke<Template>("update_template", {
          id: selectedTemplateId,
          name: templateName.trim(),
          content: templateContent,
        });
        setTemplates((prev) =>
          prev.map((t) => (t.id === updated.id ? updated : t))
        );
        showToast("模板更新成功", "success");
      } else {
        const created = await invoke<Template>("create_template", {
          name: templateName.trim(),
          content: templateContent,
        });
        setTemplates((prev) => [...prev, created]);
        setSelectedTemplateId(created.id);
        showToast("模板保存成功", "success");
      }
      await loadTemplates();
    } catch (error) {
      console.error("保存模板失败:", error);
      showToast("保存失败，请重试", "error");
    }
  };

  const handleDeleteTemplate = async (id: number) => {
    try {
      await invoke("delete_template", { id });
      setTemplates((prev) => prev.filter((t) => t.id !== id));
      if (selectedTemplateId === id) {
        handleNewTemplate();
      }
      showToast("模板已删除", "success");
    } catch (error) {
      console.error("删除模板失败:", error);
      showToast("删除失败，请重试", "error");
    }
  };

  const handleVariableChange = (name: string, value: string) => {
    setVariableValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="app-container">
      <Toast messages={toastMessages} onRemove={removeToast} />
      <div className="sidebar">
        {isLoading ? (
          <div className="loading">加载中...</div>
        ) : (
          <TemplateList
            templates={templates}
            selectedId={selectedTemplateId}
            onSelect={handleSelectTemplate}
            onDelete={handleDeleteTemplate}
            onNew={handleNewTemplate}
          />
        )}
      </div>
      <div className="main-content">
        <div className="editor-section">
          <TemplateEditor
            name={templateName}
            content={templateContent}
            onNameChange={setTemplateName}
            onContentChange={setTemplateContent}
            onSave={handleSaveTemplate}
          />
        </div>
        <div className="variables-section">
          <VariableInputs
            variables={variables}
            values={variableValues}
            onValueChange={handleVariableChange}
          />
        </div>
      </div>
      <div className="preview-section">
        <PreviewPanel content={previewContent} />
      </div>
    </div>
  );
}

export default App;
