export const CODE_LANGUAGES = [
  { value: "typescript", label: "TypeScript", extension: ".ts" },
  { value: "javascript", label: "JavaScript", extension: ".js" },
  { value: "python", label: "Python", extension: ".py" },
  { value: "java", label: "Java", extension: ".java" },
  { value: "csharp", label: "C#", extension: ".cs" },
  { value: "cpp", label: "C++", extension: ".cpp" },
  { value: "c", label: "C", extension: ".c" },
  { value: "go", label: "Go", extension: ".go" },
  { value: "rust", label: "Rust", extension: ".rs" },
  { value: "php", label: "PHP", extension: ".php" },
  { value: "ruby", label: "Ruby", extension: ".rb" },
  { value: "kotlin", label: "Kotlin", extension: ".kt" },
  { value: "swift", label: "Swift", extension: ".swift" },
  { value: "sql", label: "SQL", extension: ".sql" },
  { value: "html", label: "HTML", extension: ".html" },
  { value: "css", label: "CSS", extension: ".css" },
  { value: "scss", label: "SCSS", extension: ".scss" },
  { value: "json", label: "JSON", extension: ".json" },
  { value: "yaml", label: "YAML", extension: ".yml" },
  { value: "markdown", label: "Markdown", extension: ".md" },
  { value: "shell", label: "Shell", extension: ".sh" },
  { value: "powershell", label: "PowerShell", extension: ".ps1" },
  { value: "dockerfile", label: "Dockerfile", extension: "Dockerfile" },
  { value: "plaintext", label: "Plain text", extension: ".txt" },
];

function findLanguage(value: string | null | undefined) {
  return CODE_LANGUAGES.find((language) => language.value === value);
}

export function getLanguageLabel(value: string | null | undefined) {
  return findLanguage(value)?.label ?? "Plain text";
}

export function getLanguageExtension(value: string | null | undefined) {
  return findLanguage(value)?.extension ?? ".txt";
}
