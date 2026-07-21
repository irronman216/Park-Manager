const fs = require('fs');
const path = require('path');

const dir = 'd:\\Krish\\Kavyaa\\Kavyaa na Website Ideas\\Park Manager\\src\\pages\\employee\\security';

const apiMapping = {
    'GateAccessLog.jsx': 'fetchGateLogs',
    'MyShifts.jsx': 'fetchMyShifts',
    'IncidentReporting.jsx': 'fetchIncidents',
    'LiveCameras.jsx': 'fetchCameras',
    'VisitorManagement.jsx': 'fetchVisitors',
    'PatrolCheckpoints.jsx': 'fetchPatrols',
    'WatchlistVIP.jsx': 'fetchWatchlist',
    'ManualOverrides.jsx': 'fetchOverrides',
    'ExceptionLogs.jsx': 'fetchExceptionLogs',
    'LostAndFound.jsx': 'fetchLostAndFound',
    'Broadcasts.jsx': 'fetchBroadcasts',
    'SecurityHome.jsx': 'fetchGateLogs'
};

const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));
let total = 0;

files.forEach(file => {
    let filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Skip if already integrated
    if (content.includes('useSecurity')) return;

    const apiMethod = apiMapping[file] || 'fetchGateLogs'; // fallback

    // 1. Inject imports
    const importStatement = `import { useSecurity } from '../../../context/SecurityContext';\nimport * as securityAPI from '../../../services/securityAPI';\n`;
    
    // Find the last import statement
    const lastImportIndex = content.lastIndexOf('import ');
    if (lastImportIndex !== -1) {
        const nextLineIndex = content.indexOf('\n', lastImportIndex);
        content = content.slice(0, nextLineIndex + 1) + importStatement + content.slice(nextLineIndex + 1);
    } else {
        content = importStatement + content;
    }

    // 2. Inject hooks inside component
    const compName = file.replace('.jsx', '');
    const compDeclaration = `const ${compName} = () => {`;
    
    const dbIntegrationBlock = `
    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.${apiMethod}).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [${compName}]:", data);
            }
        });
    }, []);
`;

    if (content.includes(compDeclaration)) {
        content = content.replace(compDeclaration, compDeclaration + '\n' + dbIntegrationBlock);
        fs.writeFileSync(filePath, content);
        console.log(`Integrated DB into ${file}`);
        total++;
    }
});

console.log('Total files DB-enabled:', total);
