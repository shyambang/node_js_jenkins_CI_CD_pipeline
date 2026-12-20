
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

console.log('\n================================');
console.log(' Node.js Project Validation');
console.log('================================\n');

let hasError = false;

// Files required by your project
const requiredFiles = [
    'package.json',
    'package-lock.json',
    'server.js',
    'build_subscriber.js',
    'Dockerfile',
    'docker-compose.yml',
    'ecosystem.config.js'
];

// 1. Check required files
console.log('Checking project files...');

requiredFiles.forEach(file => {
    if (fs.existsSync(path.join(__dirname, file))) {
        console.log(`PASS: ${file} found`);
    } else {
        console.error(`FAIL: ${file} missing`);
        hasError = true;
    }
});

// 2. Validate package.json
console.log('\nChecking package.json...');

let packageData;

try {
    packageData = JSON.parse(
        fs.readFileSync(
            path.join(__dirname, 'package.json'),
            'utf8'
        )
    );

    console.log('PASS: package.json contains valid JSON');
} catch (error) {
    console.error('FAIL: Invalid package.json');
    process.exit(1);
}

// 3. Check project dependencies
console.log('\nChecking dependencies...');

const dependencies = packageData.dependencies || {};

['express', 'redis'].forEach(dependency => {
    if (dependencies[dependency]) {
        console.log(`PASS: ${dependency} dependency found`);
    } else {
        console.error(`FAIL: ${dependency} dependency missing`);
        hasError = true;
    }
});

// 4. Check JavaScript syntax
console.log('\nChecking JavaScript syntax...');

const jsFiles = [
    'server.js',
    'build_subscriber.js',
    'ecosystem.config.js'
];

jsFiles.forEach(file => {
    const filePath = path.join(__dirname, file);

    if (!fs.existsSync(filePath)) return;

    try {
        execFileSync(
            process.execPath,
            ['--check', filePath],
            { stdio: 'pipe' }
        );

        console.log(`PASS: ${file} syntax is valid`);
    } catch (error) {
        console.error(`FAIL: Syntax error in ${file}`);
        hasError = true;
    }
});

// 5. Final result
console.log('\n================================');

if (hasError) {
    console.error('PROJECT VALIDATION FAILED');
    process.exit(1);
} else {
    console.log('PROJECT VALIDATION SUCCESSFUL');
    process.exit(0);
}

