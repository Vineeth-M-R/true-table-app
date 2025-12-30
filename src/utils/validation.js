// Input validation utilities

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePhone = (phone) => {
    // Indian phone number: 10 digits
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
};

export const validatePincode = (pincode) => {
    // Indian pincode: 6 digits
    const pincodeRegex = /^\d{6}$/;
    return pincodeRegex.test(pincode);
};

export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return input;

    // Remove potentially dangerous characters
    return input
        .trim()
        .replace(/[<>]/g, '') // Remove < and >
        .substring(0, 500); // Limit length
};

export const validateQuantity = (quantity, min = 1, max = 100) => {
    const num = parseInt(quantity, 10);
    return !isNaN(num) && num >= min && num <= max;
};

export const validatePrice = (price) => {
    const num = parseFloat(price);
    return !isNaN(num) && num > 0 && num < 1000000;
};
