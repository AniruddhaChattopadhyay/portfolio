// Environment configuration

// Blog and content sections are always enabled
export const isBlogEnabled = true;

// Other environment checks can be added here
export const isProduction = process.env.NEXT_PUBLIC_ENVIRONMENT === 'production';

