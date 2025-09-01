const fs = require('fs');
const path = require('path');

const packagesDir = path.resolve(__dirname, 'packages');

// Read all packages and their versions
const packages = fs.readdirSync(packagesDir)
  .filter(dir => fs.statSync(path.join(packagesDir, dir)).isDirectory())
  .map(dir => {
    const pkgJsonPath = path.join(packagesDir, dir, 'package.json');
    const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
    return {
      name: pkgJson.name,
      version: pkgJson.version,
      dir,
      pkgJsonPath,
      pkgJson,
    };
  });

// Helper to get version by package name
const getVersion = (name) => {
  const pkg = packages.find(p => p.name === name);
  return pkg ? pkg.version : null;
};

let changed = false;

for (const pkg of packages) {
  ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies'].forEach(depType => {
    if (pkg.pkgJson[depType]) {
      for (const [depName, depVersion] of Object.entries(pkg.pkgJson[depType])) {
        if (typeof depVersion === 'string' && depVersion.startsWith('workspace:')) {
          const realVersion = getVersion(depName);
          if (realVersion) {
            console.log(`Updating ${pkg.name} ${depType} ${depName}: ${depVersion} → ${realVersion}`);
            pkg.pkgJson[depType][depName] = realVersion;
            changed = true;
          } else {
            console.warn(`No local package version found for dependency ${depName} in ${pkg.name}`);
          }
        }
      }
    }
  });

  if (changed) {
    fs.writeFileSync(pkg.pkgJsonPath, JSON.stringify(pkg.pkgJson, null, 2) + '\n');
    changed = false;
  }
}

console.log('Done updating workspace versions!');
