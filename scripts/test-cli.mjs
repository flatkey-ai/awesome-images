import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const cli = ["node", "bin/image-buddy.js"];

const list = await run([...cli, "list", "--json"]);
assert.equal(list.code, 0);
const templates = JSON.parse(list.stdout);
assert.ok(Array.isArray(templates));
assert.ok(templates.some((item) => item.id === "premium-product-hero"));

const plainList = await run([...cli, "list"]);
assert.equal(plainList.code, 0);
assert.doesNotMatch(plainList.stdout, /[\u3400-\u9fff]/);
assert.match(plainList.stdout, /premium-product-hero/);

const version = await run([...cli, "-v"]);
assert.equal(version.code, 0);
assert.match(version.stdout.trim(), /^\d+\.\d+\.\d+$/);
const typoVersion = await run([...cli, "--versino"]);
assert.equal(typoVersion.code, 0);
assert.equal(typoVersion.stdout, version.stdout);

const show = await run([...cli, "show", "premium-product-hero", "--json"]);
assert.equal(show.code, 0);
assert.equal(JSON.parse(show.stdout).id, "premium-product-hero");

const render = await run([
  ...cli,
  "render",
  "premium-product-hero",
  "--var",
  "产品名称=Image Buddy",
  "--var",
  "品牌调性=clean SaaS",
  "--var",
  "核心卖点=one-command image generation",
  "--var",
  "主色=teal"
]);
assert.equal(render.code, 0);
assert.match(render.stdout, /Image Buddy/);
assert.doesNotMatch(render.stdout, /\{\{产品名称\}\}/);

const hintedRender = await run([...cli, "render", "avatar-pack", "地雷妹", "--json"]);
assert.equal(hintedRender.code, 0, hintedRender.stderr);
const hintedRenderPayload = JSON.parse(hintedRender.stdout);
assert.match(hintedRenderPayload.prompt, /地雷妹/);
assert.deepEqual(hintedRenderPayload.missing, []);

const generateNoKey = await run([...cli, "generate", "--prompt", "premium product photo of Image Buddy"], {
  FLATKEY_IMAGE_API_KEY: "",
  FLATKEY_API_KEY: "",
  IMAGE_BUDDY_HOME: await mkdtemp(path.join(os.tmpdir(), "image-buddy-empty-"))
});
assert.notEqual(generateNoKey.code, 0);
assert.match(generateNoKey.stderr, /FLATKEY_IMAGE_API_KEY|FLATKEY_API_KEY/);
assertReferralLink(generateNoKey.stderr, "awesome-images.cli.missing-key");

const calls = [];
const server = createServer(async (request, response) => {
  const chunks = [];
  request.on("data", (chunk) => chunks.push(chunk));
  await once(request, "end");
  calls.push({
    url: request.url,
    method: request.method,
    authorization: request.headers.authorization,
    body: JSON.parse(Buffer.concat(chunks).toString("utf8"))
  });
  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(JSON.stringify({ data: [{ b64_json: Buffer.from("image").toString("base64") }] }));
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const outDir = await mkdtemp(path.join(os.tmpdir(), "image-buddy-"));
const buddyHome = await mkdtemp(path.join(os.tmpdir(), "image-buddy-home-"));
const port = server.address().port;
const onboard = await run([...cli, "onboard", "--api-key", "flatkey-test"], {
  IMAGE_BUDDY_HOME: buddyHome
});
assert.equal(onboard.code, 0, onboard.stderr);
assert.match(onboard.stdout, /Saved Flatkey API key/);
assert.match(await readFile(path.join(buddyHome, "config.json"), "utf8"), /flatkey-test/);
const generate = await run([
  ...cli,
  "generate",
  "--prompt",
  "premium product photo of Image Buddy",
  "--model",
  "gpt",
  "--base-url",
  `http://127.0.0.1:${port}`,
  "--out",
  outDir,
  "--json"
], { IMAGE_BUDDY_HOME: buddyHome, FLATKEY_IMAGE_API_KEY: "", FLATKEY_API_KEY: "" });
server.close();
assert.equal(generate.code, 0, generate.stderr);
assert.equal(calls[0].url, "/v1/images/generations");
assert.equal(calls[0].method, "POST");
assert.equal(calls[0].authorization, "Bearer flatkey-test");
assert.equal(calls[0].body.model, "gpt-image-2");
const generatePayload = JSON.parse(generate.stdout);
assert.equal(await readFile(generatePayload.artifacts[0].path, "utf8"), "image");
await rm(outDir, { recursive: true, force: true });
await rm(buddyHome, { recursive: true, force: true });

const nanoCalls = [];
const nanoServer = createServer(async (request, response) => {
  const chunks = [];
  request.on("data", (chunk) => chunks.push(chunk));
  await once(request, "end");
  nanoCalls.push({
    url: request.url,
    method: request.method,
    body: JSON.parse(Buffer.concat(chunks).toString("utf8"))
  });
  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(JSON.stringify({
    candidates: [{
      content: {
        parts: [{ inlineData: { mimeType: "image/png", data: Buffer.from("nano-image").toString("base64") } }]
      }
    }]
  }));
});
nanoServer.listen(0, "127.0.0.1");
await once(nanoServer, "listening");
const nanoOutDir = await mkdtemp(path.join(os.tmpdir(), "image-buddy-nano-"));
const nanoPort = nanoServer.address().port;
const nanoGenerate = await run([
  ...cli,
  "generate",
  "avatar-pack",
  "地雷妹",
  "--model",
  "nano",
  "--api-key",
  "flatkey-test",
  "--base-url",
  `http://127.0.0.1:${nanoPort}`,
  "--out",
  nanoOutDir,
  "--json"
]);
const nanoRequest = async (...options) => {
  const result = await run([
    ...cli,
    "generate",
    "--prompt",
    "a red kite",
    "--api-key",
    "flatkey-test",
    "--base-url",
    `http://127.0.0.1:${nanoPort}`,
    "--out",
    nanoOutDir,
    "--json",
    ...options
  ]);
  assert.equal(result.code, 0, result.stderr);
  const { url, body } = nanoCalls.at(-1);
  return { model: url.match(/^\/v1beta\/models\/([^:]+):generateContent/)?.[1], ...body.generationConfig.imageConfig };
};
assert.deepEqual(await nanoRequest(), { model: "gemini-3-pro-image", aspectRatio: "1:1" });
assert.deepEqual(await nanoRequest("--nano-model", "flash", "--size", "1024x1792"), { model: "gemini-3.1-flash-image", aspectRatio: "9:16" });
assert.deepEqual(await nanoRequest("--model", "gemini-3.1-flash-lite-image", "--size", "1536x1024", "--image-size", "1K"), {
  model: "gemini-3.1-flash-lite-image",
  aspectRatio: "3:2",
  imageSize: "1K"
});
assert.deepEqual(await nanoRequest("--model", "nano-banana-pro-preview", "--aspect", "21:9"), { model: "gemini-3-pro-image", aspectRatio: "21:9" });
assert.deepEqual(await nanoRequest("--model", "gemini-nano-banana-3"), { model: "gemini-nano-banana-3", aspectRatio: "1:1" });
nanoServer.close();
assert.equal(nanoGenerate.code, 0, nanoGenerate.stderr);
assert.match(nanoCalls[0].url, /^\/v1beta\/models\/gemini-3-pro-image:generateContent\?key=flatkey-test$/);
assert.equal(nanoCalls[0].method, "POST");
assert.match(nanoCalls[0].body.contents[0].parts[0].text, /地雷妹/);
assert.doesNotMatch(nanoCalls[0].body.contents[0].parts[0].text, /\{\{/);
assert.equal(nanoCalls[0].body.generationConfig.imageConfig.aspectRatio, "1:1");
const nanoPayload = JSON.parse(nanoGenerate.stdout);
assert.equal(await readFile(nanoPayload.artifacts[0].path, "utf8"), "nano-image");
await rm(nanoOutDir, { recursive: true, force: true });

const logCalls = [];
const logServer = createServer(async (request, response) => {
  const chunks = [];
  request.on("data", (chunk) => chunks.push(chunk));
  await once(request, "end");
  logCalls.push({ url: request.url });
  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(JSON.stringify({ data: [{ b64_json: Buffer.from("logged-image").toString("base64") }] }));
});
logServer.listen(0, "127.0.0.1");
await once(logServer, "listening");
const logOutDir = await mkdtemp(path.join(os.tmpdir(), "image-buddy-log-"));
const logPort = logServer.address().port;
const loggedGenerate = await run([
  ...cli,
  "generate",
  "--prompt",
  "premium product photo of Image Buddy",
  "--model",
  "gpt",
  "--api-key",
  "flatkey-test",
  "--base-url",
  `http://127.0.0.1:${logPort}`,
  "--out",
  logOutDir
]);
logServer.close();
assert.equal(loggedGenerate.code, 0, loggedGenerate.stderr);
assert.match(loggedGenerate.stderr, /Starting image generation/);
assert.match(loggedGenerate.stderr, /Endpoint: \/v1\/images\/generations/);
assert.match(loggedGenerate.stderr, /Saved 1 artifact/);
assert.match(loggedGenerate.stdout, /image-01\.png/);
await rm(logOutDir, { recursive: true, force: true });

const help = await run([...cli, "--help"]);
assert.equal(help.code, 0);
assert.match(help.stdout, /image-buddy generate/);
assert.match(help.stdout, /image-buddy web/);
assertReferralLink(help.stdout, "awesome-images.cli.help");

function assertReferralLink(text, content) {
  const match = text.match(/https:\/\/console\.flatkey\.ai\/keys[^\s]+/);
  assert.ok(match, "CLI must include the key-console referral link");
  const url = new URL(match[0]);
  assert.equal(url.pathname, "/keys");
  assert.equal(url.searchParams.get("utm_source"), "github");
  assert.equal(url.searchParams.get("utm_medium"), "referral");
  assert.equal(url.searchParams.get("utm_campaign"), "awesome-images");
  assert.equal(url.searchParams.get("utm_content"), content);
}

function run(command, env = {}) {
  const child = spawn(command[0], command.slice(1), {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, ...env }
  });
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (chunk) => {
    stdout += chunk;
  });
  child.stderr.on("data", (chunk) => {
    stderr += chunk;
  });
  return once(child, "close").then(([code]) => ({ code, stdout, stderr }));
}
