const fs = require("fs");

fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist");

["index.html", "css", "js", "images"].forEach((p) =>
  fs.cpSync(p, "dist/" + p, { recursive: true })
);

console.log("Built to dist/");