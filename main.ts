import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const offer = ["Life jacket", "$15", "one size fits all"];
const reason = ["for your camel", "because the desert crossing", "gets choppy after mile forty"];
const dash = "\u2014";

const line = `${offer.join(", ")} ${dash} ${reason[0]}, ${reason[1]} ${reason[2]}.`;

function asFile(target: string): string {
  const absolute = resolve(target);
  if (existsSync(absolute) && statSync(absolute).isDirectory()) {
    return join(absolute, "entry.txt");
  }
  return absolute;
}

function pickDestination(): string {
  const dirEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (dirEnv && dirEnv.length > 0) {
    return join(resolve(dirEnv), "entry.txt");
  }
  const pathEnv = process.env.OUTPUT_PATH;
  if (pathEnv && pathEnv.length > 0) {
    return asFile(pathEnv);
  }
  const cli = process.argv[2];
  if (cli && cli.length > 0) {
    return asFile(cli);
  }
  return "/output/entry.txt";
}

const destination = pickDestination();
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, line, "utf8");
