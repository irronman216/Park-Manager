const fs = require('fs');
const path = require('path');
const dir = 'd:\\Krish\\Kavyaa\\Kavyaa na Website Ideas\\Park Manager\\src\\pages\\employee\\security';

function to12Hour(timeStr) {
    let parts = timeStr.split(':');
    let h = parseInt(parts[0], 10);
    let m = parts[1];
    let s = parts[2];
    
    let ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    let hStr = String(h).padStart(2, '0');
    
    if (s) {
        return `${hStr}:${m}:${s} ${ampm}`;
    }
    return `${hStr}:${m} ${ampm}`;
}

const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));
let total = 0;

files.forEach(file => {
    let filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Regex: avoid negative signs like -00:15
    // Avoid double AM/PM matching with negative lookahead (?!\s*[APap][Mm])
    let newContent = content.replace(/(?<![-])\b([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?\b(?!\s*[APap][Mm])/g, (match) => {
        return to12Hour(match);
    });
    
    if (content !== newContent) {
        fs.writeFileSync(filePath, newContent);
        console.log(`Updated ${file}`);
        total++;
    }
});
console.log('Total files updated:', total);
