import "./VariableInputs.css";

interface VariableInputsProps {
  variables: string[];
  values: Record<string, string>;
  onValueChange: (name: string, value: string) => void;
}

export default function VariableInputs({
  variables,
  values,
  onValueChange,
}: VariableInputsProps) {
  if (variables.length === 0) {
    return (
      <div className="variable-inputs">
        <h2>变量输入</h2>
        <div className="empty-variables">模板中暂无变量</div>
      </div>
    );
  }

  return (
    <div className="variable-inputs">
      <h2>变量输入</h2>
      <div className="variable-inputs-content">
        {variables.map((variable) => (
          <div key={variable} className="variable-input-group">
            <label htmlFor={`var-${variable}`}>{variable}</label>
            <input
              id={`var-${variable}`}
              type="text"
              value={values[variable] || ""}
              onChange={(e) => onValueChange(variable, e.target.value)}
              placeholder={`请输入 ${variable}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
