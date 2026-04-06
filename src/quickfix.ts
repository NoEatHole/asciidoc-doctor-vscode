import * as vscode from "vscode";

export class AsciidocQuickFixProvider
  implements vscode.CodeActionProvider
{
  provideCodeActions(
    document: vscode.TextDocument,
    range: vscode.Range,
    context: vscode.CodeActionContext
  ): vscode.CodeAction[] {
    const actions: vscode.CodeAction[] = [];

    for (const diagnostic of context.diagnostics) {
      if (diagnostic.message.includes("Missing include")) {
        const fileMatch = diagnostic.message.match(/include: (.+)$/);

        if (fileMatch) {
          const file = fileMatch[1];

          const action = new vscode.CodeAction(
            `Create missing include file: ${file}`,
            vscode.CodeActionKind.QuickFix
          );

          action.edit = new vscode.WorkspaceEdit();
          const uri = vscode.Uri.file(file);

          action.edit.createFile(uri, { ignoreIfExists: true });
          action.diagnostics = [diagnostic];

          actions.push(action);
        }
      }

      if (diagnostic.message.includes("Missing image")) {
        const fileMatch = diagnostic.message.match(/image: (.+)$/);

        if (fileMatch) {
          const file = fileMatch[1];

          const action = new vscode.CodeAction(
            `Create missing image placeholder: ${file}`,
            vscode.CodeActionKind.QuickFix
          );

          const edit = new vscode.WorkspaceEdit();
          edit.createFile(vscode.Uri.file(file), {
            ignoreIfExists: true,
          });

          action.edit = edit;
          action.diagnostics = [diagnostic];

          actions.push(action);
        }
      }
    }

    return actions;
  }
}