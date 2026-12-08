const fs = require("fs");
const path = require("path");

const buildDirectory = path.resolve(__dirname, "../dist");
const repositoryRoot = path.resolve(__dirname, "..");

if (!fs.existsSync(path.join(buildDirectory, "index.html"))) {
  throw new Error("Production build not found in dist/. Run the Vue CLI build first.");
}

function copyBuildFiles(sourceDirectory, destinationDirectory) {
  for (const entry of fs.readdirSync(sourceDirectory, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDirectory, entry.name);
    const destinationPath = path.join(destinationDirectory, entry.name);

    if (entry.isDirectory()) {
      fs.mkdirSync(destinationPath, { recursive: true });
      copyBuildFiles(sourcePath, destinationPath);
    } else {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

copyBuildFiles(buildDirectory, repositoryRoot);
