import { exec } from "child_process";
import { Report } from "./types";

export function runDoctor(
  cliPath: string,
  workspace: string
): Promise<Report> {
  return new Promise((resolve, reject) => {
    exec(
      `${cliPath} ${workspace} --json`,
      (error, stdout, stderr) => {
        if (error) {
          reject(stderr || error.message);
          return;
        }

        try {
          const parsed: Report = JSON.parse(stdout);
          resolve(parsed);
        } catch (e) {
          reject("Invalid JSON from CLI");
        }
      }
    );
  });
}