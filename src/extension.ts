import * as vscode from "vscode";
import { runDoctor } from "./runner";
import { updateDiagnostics } from "./diagnostics";

let timeout: NodeJS.Timeout | undefined;

function getConfig() {
  const config = vscode.workspace.getConfiguration("asciidocDoctor");

  return {
    cliPath: config.get<string>("cliPath") || "asciidoc-doctor",
    autoRun: config.get<boolean>("autoRun") ?? true,
    debounceMs: config.get<number>("debounceMs") ?? 800,
  };
}

async function runScan(cliPath: string, workspacePath: string) {
  try {
    const report = await runDoctor(cliPath, workspacePath);
    updateDiagnostics(report);
  } catch (err: any) {
    vscode.window.showErrorMessage(`AsciiDoc Doctor: ${err}`);
  }
}

function scheduleScan(cliPath: string, workspacePath: string, delay: number) {
  if (timeout) clearTimeout(timeout);

  timeout = setTimeout(() => {
    runScan(cliPath, workspacePath);
  }, delay);
}

export function activate(context: vscode.ExtensionContext) {
  const config = getConfig();

  const workspace = vscode.workspace.workspaceFolders?.[0];

  if (!workspace) {
    return;
  }

  // COMMAND: manual scan
  context.subscriptions.push(
    vscode.commands.registerCommand("asciidocDoctor.scan", async () => {
      const cfg = getConfig();
      await runScan(cfg.cliPath, workspace.uri.fsPath);
      vscode.window.showInformationMessage("AsciiDoc Doctor scan complete");
    })
  );

  // AUTO RUN ON SAVE
  context.subscriptions.push(
    vscode.workspace.onDidSaveTextDocument((doc) => {
      const cfg = getConfig();

      if (!cfg.autoRun) return;
      if (doc.languageId !== "asciidoc") return;

      scheduleScan(cfg.cliPath, workspace.uri.fsPath, cfg.debounceMs);
    })
  );

  // optional: run once on startup
  const cfg = getConfig();
  runScan(cfg.cliPath, workspace.uri.fsPath);
}

export function deactivate() {
  if (timeout) clearTimeout(timeout);
}