const fs = require('fs');
const path = require('path');

const contextDir = path.join(__dirname, 'src', 'context');

// Mapping of files to their new directory depth
const depthMap = {
    'AdminContext.jsx': 1, // src/context/ADMIN
    'SettingsContext.jsx': 1,
    'StaffContext.jsx': 1,
    'InventoryContext.jsx': 1,
    'ReportsLogsContext.jsx': 1,
    'BroadcastContext.jsx': 1,

    'UserContext.jsx': 1, // src/context/USER
    'BookingsContext.jsx': 1,
    'VehiclesContext.jsx': 1,

    'EmployeeServiceHUB.jsx': 1, // src/context/EMPLOYEE
    'ValetContext.jsx': 2,       // src/context/EMPLOYEE/VALET
    
    'SecurityContext.jsx': 2,    // src/context/EMPLOYEE/SECURITY
    'SentryContext.jsx': 2,
    'IncidentContext.jsx': 2,
    'SafetyContext.jsx': 2,

    'OperationsContext.jsx': 2,  // src/context/EMPLOYEE/OPERATIONS
    'TicketsContext.jsx': 2
};

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(fullPath));
        } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
            results.push(fullPath);
        }
    });
    return results;
}

const allContextFiles = walk(contextDir);

for (const file of allContextFiles) {
    const filename = path.basename(file);
    const depth = depthMap[filename];
    
    // Only fix files that were moved
    if (depth) {
        let content = fs.readFileSync(file, 'utf8');
        let original = content;

        // If depth is 1, replace '../' with '../../'
        // If depth is 2, replace '../' with '../../../'
        
        // Wait, if it already has '../../' from a previous replace?
        // We need to be careful. The original was '../'. So any import from '../something' needs to be replaced.
        // Regex: import ... from '../something'
        
        // Let's replace anything that looks like "from '../" or from '../"
        // But only if it's NOT already "../../"
        // A safer way is to match (['"])\.\./(?!(\.\./)) and replace with $1 + '../'.repeat(depth)
        
        let prefix = '';
        for (let i = 0; i < depth + 1; i++) {
            prefix += '../';
        }

        // e.g. depth 1 (moved 1 dir down): old path was `../services`, new path should be `../../services`.
        // So we match precisely `from '../` or `import '../` and replace with `from '../../`

        content = content.replace(/(from\s+['"])\.\.\//g, '$1' + prefix);
        content = content.replace(/(import\s+['"])\.\.\//g, '$1' + prefix);

        if (content !== original) {
            fs.writeFileSync(file, content, 'utf8');
            console.log('Fixed imports inside: ' + file);
        }
    }
}
