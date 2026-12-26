import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  chmodSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const workflow = readFileSync(
  new URL(
    "../.github/workflows/sibling-dependency-update.yml",
    import.meta.url,
  ),
  "utf8",
);

/** The script of every `run: |` block that polls a commit's check-runs, with each workflow expression replaced by a placeholder. */
function pollingScripts() {
  const lines = workflow.split("\n");
  const scripts = [];
  lines.forEach((line, start) => {
    const run = /^(\s*)(- )?run: \|$/.exec(line);
    if (run === null) return;
    const indent = run[1].length + (run[2]?.length ?? 0);
    const body = [];
    for (const next of lines.slice(start + 1)) {
      if (next.trim() !== "" && next.search(/\S/) <= indent) break;
      body.push(next);
    }
    const script = body.join("\n").replaceAll(/\$\{\{.*?\}\}/g, "placeholder");
    if (script.includes("/check-runs")) scripts.push(script);
  });
  return scripts;
}

test("a poll of the check-runs survives one failed read", () => {
  const scripts = pollingScripts();
  assert.notEqual(scripts.length, 0);
  for (const script of scripts) {
    const dir = mkdtempSync(join(tmpdir(), "poll-"));
    try {
      // The first read of the check-runs fails as a dropped connection does; later ones answer with a registered check, or none pending.
      writeFileSync(
        join(dir, "gh"),
        `#!/bin/sh
case "$*" in
  *check-runs*)
    if [ ! -e "${dir}/failed" ]; then touch "${dir}/failed"; echo "unexpected EOF" >&2; exit 1; fi
    case "$*" in *select*) echo 0 ;; *) echo 1 ;; esac ;;
  *) echo merged >> "${dir}/merges" ;;
esac
`,
      );
      writeFileSync(join(dir, "sleep"), "#!/bin/sh\n");
      chmodSync(join(dir, "gh"), 0o755);
      chmodSync(join(dir, "sleep"), 0o755);
      execFileSync("bash", ["-e", "-o", "pipefail", "-c", script], {
        env: {
          ...process.env,
          PATH: `${dir}:${process.env.PATH}`,
          PR_URL: "url",
          HEAD_SHA: "sha",
          BRANCH: "branch",
        },
        stdio: "pipe",
      });
      if (script.includes("gh pr merge"))
        assert.equal(readFileSync(join(dir, "merges"), "utf8"), "merged\n");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});
