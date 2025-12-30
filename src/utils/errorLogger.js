// Error logging utility
// In production, this would send to Sentry or similar service

class ErrorLogger {
    static log(error, context = {}) {
        const errorInfo = {
            message: error.message,
            stack: error.stack,
            context,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
        };

        // Log to console in development
        if (__DEV__) {
            console.error('Error logged:', errorInfo);
        }

        // In production, send to error tracking service
        // Example: Sentry.captureException(error, { extra: context });

        return errorInfo;
    }

    static logApiError(endpoint, error, params = {}) {
        return this.log(error, {
            type: 'API_ERROR',
            endpoint,
            params,
        });
    }

    static logAuthError(error, action) {
        return this.log(error, {
            type: 'AUTH_ERROR',
            action,
        });
    }

    static logPaymentError(error, orderId) {
        return this.log(error, {
            type: 'PAYMENT_ERROR',
            orderId,
        });
    }
}

export default ErrorLogger;
