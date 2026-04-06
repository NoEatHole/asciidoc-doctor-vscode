// runner.ts
import { exec } from "child_process";

export function runDoctor(workspacePath: string): Promise<any> {
  return new Promise((resolve, reject) => {
    exec(
      `asciidoc-doctor ${workspacePath} --json`,
      (error, stdout, stderr) => {
        if (error) {
          reject(stderr);
        } else {
          resolve(JSON.parse(stdout));
        }
      }
    );
  });
}