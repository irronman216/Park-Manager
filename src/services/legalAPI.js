import axios from 'axios';

// IMPORTANT: Replace this with your actual PostgreSQL backend URL once it's live
// const API_URL = 'http://localhost:5000/api/legal'; 
// const api = axios.create({ baseURL: API_URL });

export const legalAPI = {
    // Fetch Terms & Policy Content
    getTermsPolicy: async () => {
        // UNCOMMENT THIS FOR REAL POSTGRESQL DB CALL:
        // return await api.get('/terms');
        
        // MOCK DATA for now
        return new Promise(resolve => setTimeout(() => resolve({
            data: {
                lastUpdated: 'January 2026',
                terms: {
                    title: 'Terms of Service',
                    content: 'Welcome to Park Manager. These Terms of Service ("Terms") govern your access to and use of the Park Manager platform...' // Will be populated in Context
                },
                privacy: {
                    title: 'Privacy Policy',
                    content: 'At Park Manager, we take your privacy seriously. This policy describes how we collect, use, and protect your data...'
                }
            }
        }), 800));
    },

    // Fetch Security Page Content
    getSecurityData: async () => {
        // UNCOMMENT THIS FOR REAL POSTGRESQL DB CALL:
        // return await api.get('/security');
        
        // MOCK DATA for now
        return new Promise(resolve => setTimeout(() => resolve({
            data: {
                status: 'operational', // 'operational' | 'degraded' | 'down'
                highlights: [
                    { id: 'data-enc', icon: 'Lock', title: 'Data Encryption', desc: 'Military-grade AES-256 encryption for all data at rest and TLS 1.3 in transit.' },
                    { id: 'acc-ctrl', icon: 'Shield', title: 'Access Control', desc: 'Strict role-based access control (RBAC) and mandatory 2FA for administrative operations.' },
                    { id: 'infra', icon: 'Server', title: 'Infrastructure', desc: 'Hosted on resilient global edge networks ensuring 99.9% guaranteed uptime.' }
                ],
                dataProtection: [
                    "AES-256 encryption at rest for all stored data.",
                    "TLS 1.3 encryption for all data in transit across our APIs and web applications.",
                    "Strict Firebase security rules enforcing row-level security.",
                    "No raw passwords stored; we utilize salted, non-reversible cryptographic hashing."
                ],
                accessAuth: [
                    "Role-based access control (Admin, Security, Valet, Operations).",
                    "Secure JWT session management with aggressive expiration and rotation policies.",
                    "Immutable audit logs recording every operational and administrative action.",
                    "Automated anomaly detection for suspicious login attempts or unusual API traffic."
                ],
                infrastructure: [
                    "Hosted natively on Google Cloud via Firebase infrastructure.",
                    "Guaranteed 99.9% uptime Service Level Agreement (SLA).",
                    "Daily automated off-site backups across multiple availability zones.",
                    "Vercel edge deployment for instantaneous front-end delivery worldwide."
                ]
            }
        }), 800));
    },

    // Fetch Contact Page Info (Emails, addresses, etc.)
    getContactInfo: async () => {
        // UNCOMMENT THIS FOR REAL POSTGRESQL DB CALL:
        // return await api.get('/contact/info');
        
        // MOCK DATA for now
        return new Promise(resolve => setTimeout(() => resolve({
            data: {
                emails: ['hello@parkmanager.in', 'support@parkmanager.in'],
                phones: ['+91 79 4567 8900', 'Mon–Sat, 9AM–7PM IST'],
                office: ['Karnavati Business Park', 'Ahmedabad, Gujarat 380015'],
                responseTimes: ['Support: Within 4 hours', 'Sales: Within 24 hours', 'Partnerships: 2–3 business days']
            }
        }), 800));
    },

    // Submit Contact Form to PostgreSQL
    submitContactMessage: async (formData) => {
        // UNCOMMENT THIS FOR REAL POSTGRESQL DB CALL:
        // return await api.post('/contact/submit', formData);
        
        // MOCK SUBMISSION for now
        return new Promise(resolve => setTimeout(() => resolve({
            status: 200,
            data: { success: true, message: 'Message sent successfully.' }
        }), 1200));
    }
};
