/**
 * Stock API Keys Configuration
 * 
 * Extracted from existing projects in C:\Users\zerou\Documents\Coding
 * These keys are used as fallbacks when Yahoo Finance (free) is unavailable
 */

export const STOCK_API_KEYS = {
  // Polygon.io - Real-time and historical market data
  POLYGON: '<REDACTED>',
  
  // Finnhub - Real-time stock data, news, and fundamentals (multiple keys)
  FINNHUB: '<REDACTED>',
  FINNHUB_NEW: '<REDACTED>', // New key found
  
  // Alpha Vantage - Stock market data (multiple keys for failover)
  ALPHA_VANTAGE: '<REDACTED>',
  <REDACTED>: '<REDACTED>',
  ALPHA_VANTAGE_ALT: '<REDACTED>', // From MyPredictor
  ALPHA_VANTAGE_NEW: '<REDACTED>', // New key found
  
  // Tiingo - Financial data API
  TIINGO: '<REDACTED>',
  
  // Marketstack - Market data API
  MARKETSTACK: '<REDACTED>',
  
  // RapidAPI - Gateway to multiple APIs (can be used for scraping APIs too)
  RAPIDAPI: '<REDACTED>',
  
  // Google Custom Search (can be used for web scraping/search)
  GOOGLE_CUSTOM_SEARCH: '<REDACTED>',
  GOOGLE_CSE_ID: 'd0432542ea931417b',
  
  // Alpaca Markets - Trading API (paper trading)
  ALPACA_API_KEY: '<REDACTED>',
  ALPACA_SECRET_KEY: '<REDACTED>',
  ALPACA_PAPER: true,
  
  // Nasdaq Data Link
  NASDAQ_DATALINK: '<REDACTED>',
  
  // Twelve Data - Real-time and historical stock data
  TWELVE_DATA: '<REDACTED>',
};

/**
 * API Rate Limits (calls per minute/day)
 * Used to prevent hitting rate limits
 */
export const API_RATE_LIMITS = {
  POLYGON: { callsPerMinute: 5, callsPerDay: 200 },
  FINNHUB: { callsPerMinute: 60, callsPerDay: 500 },
  ALPHA_VANTAGE: { callsPerMinute: 5, callsPerDay: 500 },
  TIINGO: { callsPerMinute: 5, callsPerDay: 500 },
  MARKETSTACK: { callsPerMinute: 5, callsPerDay: 1000 },
  TWELVE_DATA: { callsPerMinute: 8, callsPerDay: 800 }, // Free tier: 800 calls/day
  YAHOO_FINANCE: { callsPerMinute: 2, callsPerDay: 500 }, // Free, no key needed
};

/**
 * API Priority Order
 * Try these in order when fetching stock data
 */
export const API_PRIORITY = [
  'YAHOO_FINANCE',  // Free, no key needed
  'POLYGON',        // Good rate limits
  'TWELVE_DATA',    // Good free tier (800 calls/day)
  'FINNHUB',        // High rate limits
  'TIINGO',         // Backup
  'MARKETSTACK',    // Backup
  'ALPHA_VANTAGE',  // Last resort
];
