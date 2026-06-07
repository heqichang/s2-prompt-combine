const VARIABLE_PATTERN = /\{\{([^{}]+?)\}\}/g

export function parseVariables(template: string): string[] {
  const variables = new Set<string>()
  let match: RegExpExecArray | null

  while ((match = VARIABLE_PATTERN.exec(template)) !== null) {
    const name = match[1].trim()
    if (name) {
      variables.add(name)
    }
  }

  return Array.from(variables)
}

export function renderTemplate(
  template: string,
  variables: Record<string, string>
): string {
  return template.replace(VARIABLE_PATTERN, (match, rawName) => {
    const varName = rawName.trim()
    return variables[varName] !== undefined ? variables[varName] : match
  })
}
