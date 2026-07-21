const fs = require('fs');
const path = require('path');
const dir = 'd:\\Krish\\Kavyaa\\Kavyaa na Website Ideas\\Park Manager\\src\\pages\\employee\\security';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));
let total = 0;

files.forEach(file => {
    let filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace { hour12: false } with { hour12: true }
    content = content.replace(/\{(\s*)hour12\s*:\s*false\s*\}/g, '{$1hour12: true }');
    
    // Replace toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    // with toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    content = content.replace(/toLocaleTimeString\(\[\]\,\s*\{hour:\s*'2-digit',\s*minute:\s*'2-digit'\}\)/g, "toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })");

    if (content !== original) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated ${file}`);
        total++;
    }
});
console.log('Total files updated for live clocks:', total);
