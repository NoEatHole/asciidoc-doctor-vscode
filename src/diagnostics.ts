import * as vscode from "vscode";
import { Report, Issue } from "./types";

const collection =
  vscode.languages.createDiagnosticCollection("asciidoc-doctor");

function severityMap(sev: string): vscode.DiagnosticSeverity {
  switch (sev) {
    case "error":
      return vscode.DiagnosticSeverity.Error;
    case "warning":
      return vscode.DiagnosticSeverity.Warning;
    default:
      return vscode.DiagnosticSeverity.Information;
  }
}

export function updateDiagnostics(report: Report) {
  collection.clear();

  const byFile = new Map<string, vscode.Diagnostic[]>();

  for (const issue of report.issues) {
    const uri = vscode.Uri.file(issue.file);

    const range = new vscode.Range(
      issue.range.start.line,
      issue.range.start.character,
      issue.range.end.line,
      issue.range.end.character
    );

    const diagnostic = new vscode.Diagnostic(
      range,
      issue.message,
      severityMap(issue.severity)
    );

    if (!byFile.has(issue.file)) {
      byFile.set(issue.file, []);
    }

    byFile.get(issue.file)!.push(diagnostic);
  }

  for (const [file, diagnostics] of byFile.entries()) {
    collection.set(vscode.Uri.file(file), diagnostics);
  }
}