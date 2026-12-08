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

function removeStaleGeneratedFiles(destinationRoot, directory, currentFiles, pattern) {
  const destinationDirectory = path.join(destinationRoot, directory);
  if (!fs.existsSync(destinationDirectory)) {
    return;
  }

  for (const entry of fs.readdirSync(destinationDirectory, { withFileTypes: true })) {
    if (entry.isFile() && pattern.test(entry.name) && !currentFiles.has(entry.name)) {
      fs.unlinkSync(path.join(destinationDirectory, entry.name));
    }
  }
}

function publishBuild(destinationRoot) {
  for (const directory of ["css", "js"]) {
    const buildSubdirectory = path.join(buildDirectory, directory);
    const currentFiles = new Set(fs.readdirSync(buildSubdirectory));
    removeStaleGeneratedFiles(
      destinationRoot,
      directory,
      currentFiles,
      /^(app|about|chunk-vendors)\.[a-f0-9]+\.(js|css)(\.map)?$/
    );
  }

  const currentPrecacheManifests = new Set(
    fs.readdirSync(buildDirectory).filter((filename) => /^precache-manifest\.[a-f0-9]+\.js$/.test(filename))
  );
  removeStaleGeneratedFiles(
    destinationRoot,
    "",
    currentPrecacheManifests,
    /^precache-manifest\.[a-f0-9]+\.js$/
  );

  copyBuildFiles(buildDirectory, destinationRoot);
}

publishBuild(repositoryRoot);
publishBuild(path.join(repositoryRoot, "docs"));
