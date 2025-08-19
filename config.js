// Configuration file for DigitalCraft Studio
const CONFIG = {
    // Google Sheets API Configuration
    GOOGLE_SHEETS: {
        SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxo_v-yzzhrUpORzoS8PGDf6RgjcorckMcew6fa4-i9t0V7dP9bD9-4XZnHcs6kCGK3/exec', // Replace with your actual deployment URL
        ENABLED: true
    },
    
    // Form Configuration
    FORM: {
        SUCCESS_MESSAGE: 'Thank you for your message! We will get back to you within 2 hours.',
        ERROR_MESSAGE: 'Sorry, there was an error sending your message. Please try again or contact us directly.',
        LOADING_TEXT: '<i class="fas fa-spinner fa-spin"></i> Sending...',
        SUCCESS_DURATION: 5000, // 5 seconds
        ERROR_DURATION: 8000    // 8 seconds
    },
    
    // Contact Information
    CONTACT: {
        PHONE: '+91 9897600313',
        EMAIL: 'ayushsingh.official.1310@gmail.com',
        ADDRESS: '1621-A Near Old Bus Stand, Mathura, UP, INDIA'
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
