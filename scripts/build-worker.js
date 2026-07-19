const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const serverDir = path.join(dist, "server");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(serverDir, { recursive: true });

const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "application/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".webmanifest", "application/manifest+json; charset=utf-8"],
  [".png", "image/png"],
  [".ico", "image/x-icon"],
  [".pdf", "application/pdf"]
]);

const textRoutes = {};
const binaryRoutes = {};

const rootTextFiles = fs.readdirSync(root).filter((file) => file.endsWith(".html"));
rootTextFiles.push("styles.css", "main.js");

for (const file of rootTextFiles) {
  const route = `/${file}`;
  textRoutes[route] = {
    type: contentType(file),
    body: fs.readFileSync(path.join(root, file), "utf8")
  };
}

const assetsDir = path.join(root, "assets");
for (const file of fs.readdirSync(assetsDir)) {
  const fullPath = path.join(assetsDir, file);
  if (!fs.statSync(fullPath).isFile()) continue;

  const route = `/assets/${file}`;
  if (isTextAsset(file)) {
    textRoutes[route] = {
      type: contentType(file),
      body: fs.readFileSync(fullPath, "utf8")
    };
  } else {
    binaryRoutes[route] = {
      type: contentType(file),
      base64: fs.readFileSync(fullPath).toString("base64")
    };
  }
}

const worker = `const textRoutes = ${JSON.stringify(textRoutes)};
const binaryRoutes = ${JSON.stringify(binaryRoutes)};

function decodeBase64(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

function routeFor(pathname) {
  if (pathname === "/") return "/index.html";
  if (textRoutes[pathname] || binaryRoutes[pathname]) return pathname;
  if (!pathname.endsWith(".html") && textRoutes[pathname + ".html"]) return pathname + ".html";
  return "/404.html";
}

function headers(type, status) {
  const cacheControl = status === 200 && !type.startsWith("text/html")
    ? "public, max-age=31536000, immutable"
    : "no-cache";

  return {
    "content-type": type,
    "cache-control": cacheControl,
    "x-content-type-options": "nosniff"
  };
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const route = routeFor(url.pathname);
    const status = route === "/404.html" && url.pathname !== "/404.html" ? 404 : 200;

    if (textRoutes[route]) {
      const entry = textRoutes[route];
      return new Response(entry.body, { status, headers: headers(entry.type, status) });
    }

    const entry = binaryRoutes[route];
    return new Response(decodeBase64(entry.base64), { status, headers: headers(entry.type, status) });
  }
};
`;

fs.writeFileSync(path.join(serverDir, "index.js"), worker, "utf8");

function contentType(file) {
  return contentTypes.get(path.extname(file).toLowerCase()) || "application/octet-stream";
}

function isTextAsset(file) {
  return [".json", ".webmanifest", ".txt", ".svg"].includes(path.extname(file).toLowerCase());
}
