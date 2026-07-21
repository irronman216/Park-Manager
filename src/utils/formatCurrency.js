/**
 * Formats a number or string into Indian Currency format (e.g., ₹1,08,000)
 * @param {number|string} amount - The amount to format
 * @returns {string} - Formatted currency string with ₹ symbol
 */
export const formatCurrency = (amount) => {
    if (amount === undefined || amount === null) return '₹0';

    // Parse string to number if needed, removing non-numeric chars except dot
    const num = typeof amount === 'string' ? parseFloat(amount.toString().replace(/[^0-9.-]+/g, "")) : amount;

    if (isNaN(num)) return '₹0';

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(num);
};
