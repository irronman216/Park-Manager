import React, { createContext, useState, useEffect, useContext } from 'react';
import { legalAPI } from '../services/legalAPI';

const LegalContext = createContext();

export const useLegalContext = () => useContext(LegalContext);

export const LegalProvider = ({ children }) => {
    // Terms & Policy State
    const [termsData, setTermsData] = useState(null);
    const [isLoadingTerms, setIsLoadingTerms] = useState(true);

    // Security State
    const [securityData, setSecurityData] = useState(null);
    const [isLoadingSecurity, setIsLoadingSecurity] = useState(true);

    // Contact State
    const [contactInfo, setContactInfo] = useState(null);
    const [isLoadingContact, setIsLoadingContact] = useState(true);

    // Load Data
    useEffect(() => {
        const fetchLegalData = async () => {
            try {
                // Fetch all data concurrently
                const [termsRes, secRes, contactRes] = await Promise.all([
                    legalAPI.getTermsPolicy(),
                    legalAPI.getSecurityData(),
                    legalAPI.getContactInfo()
                ]);

                setTermsData(termsRes.data);
                setIsLoadingTerms(false);

                setSecurityData(secRes.data);
                setIsLoadingSecurity(false);

                setContactInfo(contactRes.data);
                setIsLoadingContact(false);

            } catch (error) {
                console.error("Failed to load Legal Data from DB:", error);
                // Handle errors (you can set error states here if needed)
                setIsLoadingTerms(false);
                setIsLoadingSecurity(false);
                setIsLoadingContact(false);
            }
        };

        fetchLegalData();
    }, []);

    // Form Submission Method
    const submitContactForm = async (formData) => {
        try {
            const res = await legalAPI.submitContactMessage(formData);
            return res.data;
        } catch (error) {
            console.error("Contact Form Submission Error:", error);
            throw error;
        }
    };

    const value = {
        termsData,
        isLoadingTerms,
        securityData,
        isLoadingSecurity,
        contactInfo,
        isLoadingContact,
        submitContactForm
    };

    return (
        <LegalContext.Provider value={value}>
            {children}
        </LegalContext.Provider>
    );
};
