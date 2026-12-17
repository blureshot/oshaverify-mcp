#!/usr/bin/env node
// Stdio bridge to the hosted OSHAVerify MCP server (https://oshaverify.com/mcp) for clients that only run local servers.
// Set OSHAVERIFY_API_KEY to send your key; without it the free tools work with a daily limit.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const url = process.env.OSHAVERIFY_MCP_URL || "https://oshaverify.com/mcp";
const args = [url, "--transport", "http-only"];
if (process.env.OSHAVERIFY_API_KEY) args.push("--header", `Authorization: Bearer ${process.env.OSHAVERIFY_API_KEY}`);

const pkgDir = path.dirname(require.resolve("mcp-remote/package.json"));
const bin = require("mcp-remote/package.json").bin;
const entry = path.join(pkgDir, typeof bin === "string" ? bin : bin["mcp-remote"]);
const child = spawn(process.execPath, [entry, ...args], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 0));
