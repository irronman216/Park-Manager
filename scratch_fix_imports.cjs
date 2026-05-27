const fs = require('fs');
const path = require('path');

const dir = 'd:\\Krish\\Kavyaa\\Kavyaa na Website Ideas\\Park Manager\\src\\pages\\employee\\security';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

const injectedString1 = "import { useSecurity } from '../../../context/SecurityContext';\n";
const injectedString2 = "import * as securityAPI from '../../../services/securityAPI';\n";

let total = 0;

files.forEach(file => {
    let filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Remove the bad injects
    content = content.replace(injectedString1, '');
    content = content.replace(injectedString2, '');

    // Now inject it properly after the first line (assuming first line is import React)
    const firstNewLine = content.indexOf('\n');
    content = content.slice(0, firstNewLine + 1) + injectedString1 + injectedString2 + content.slice(firstNewLine + 1);

    fs.writeFileSync(filePath, content);
    console.log(`Fixed imports in ${file}`);
    total++;
});

console.log('Fixed files:', total);
