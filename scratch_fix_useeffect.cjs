const fs = require('fs');
const path = require('path');

const dir = 'd:\\Krish\\Kavyaa\\Kavyaa na Website Ideas\\Park Manager\\src\\pages\\employee\\security';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));
let total = 0;

files.forEach(file => {
    let filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Make sure useEffect is imported
    const reactImportRegex = /import\s+React.*?from\s+['"]react['"];/;
    const match = content.match(reactImportRegex);

    if (match) {
        let reactImport = match[0];
        if (!reactImport.includes('useEffect')) {
            // Add useEffect to the import statement
            if (reactImport.includes('{')) {
                reactImport = reactImport.replace('{', '{ useEffect,');
            } else {
                reactImport = reactImport.replace('React', 'React, { useEffect }');
            }
            content = content.replace(match[0], reactImport);
            fs.writeFileSync(filePath, content);
            console.log(`Added useEffect to ${file}`);
            total++;
        }
    } else {
        // If no React import, just add one at the top
        content = "import React, { useEffect } from 'react';\n" + content;
        fs.writeFileSync(filePath, content);
        console.log(`Added React/useEffect to ${file}`);
        total++;
    }
});

console.log('Fixed useEffect in files:', total);
