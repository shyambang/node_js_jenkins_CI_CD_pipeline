
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Starting Node.js project validation...');

// 1. Check package.json
const packagePath = path.join(__dirname, 'package.json');

if (!fs.existsSync(packagePath)) {
    console.error('ERROR: package.json not found!');
    process.exit(1);
}

console.log('SUCCESS: package.json found');

// 2. Validate package.json JSON format
let packageData;

try {
    packageData = JSON.parse(
        fs.readFileSync(packagePath, 'utf8')
    );
    console.log('SUCCESS: package.json is valid');
} catch (error) {
    console.error('ERROR: Invalid package.json format');
    process.exit(1);
}

// 3. Check project name
if (!packageData.name) {
    console.error('ERROR: Project name is missing');
    process.exit(1);
}

console.log('SUCCESS: Project name:', packageData.name);

// 4. Check dependencies
if (!packageData.dependencies &&
    !packageData.devDependencies) {
    console.warn('WARNING: No dependencies found');
} else {
    console.log('SUCCESS: Dependencies configured');
}

// 5. Check main application file
const mainFile = packageData.main || 'index.js';

if (fs.existsSync(path.join(__dirname, mainFile))) {
    console.log('SUCCESS: Main application file found');
} else {
    console.warn('WARNING: Main application file not found:', mainFile);
}

// 6. Check JavaScript syntax
try {
    execSync('node --check validate.js', {
        stdio: 'inherit',
        cwd: __dirname
    });

    console.log('SUCCESS: Validation script syntax is correct');
} catch (error) {
    console.error('ERROR: JavaScript syntax validation failed');
    process.exit(1);
}

console.log('Node.js project validation completed successfully!');
