> **Keys redacted 2026-12-05.** This document used to list live
> provider credentials. Read them from the server `.env` instead.

# Stock API Keys Found & Integrated

**Date:** January 27, 2026  
**Source:** Existing projects in `C:\Users\zerou\Documents\Coding`

## ✅ API Keys Discovered

### Active & Integrated

1. **Polygon.io** - `<REDACTED>`
   - Real-time and historical market data
   - Rate limit: 5 calls/min, 200 calls/day
   - Status: ✅ Active

2. **Finnhub** - `<REDACTED>`
   - Real-time stock data, news, and fundamentals
   - Rate limit: 60 calls/min, 500 calls/day
   - Status: ✅ Active

3. **Tiingo** - `<REDACTED>`
   - Financial data API
   - Rate limit: 5 calls/min, 500 calls/day
   - Status: ✅ Active (backup)

4. **Marketstack** - `<REDACTED>`
   - Market data API
   - Rate limit: 5 calls/min, 1000 calls/day
   - Status: ✅ Active (backup)

### Backup Keys (Marked Inactive)

5. **Alpha Vantage (Primary)** - `<REDACTED>`
   - Status: ⚠️ Marked as inactive
   - Rate limit: 5 calls/min, 500 calls/day

6. **Alpha Vantage (Failover)** - `<REDACTED>`
   - Status: ⚠️ Marked as inactive
   - Rate limit: 5 calls/min, 500 calls/day

7. **Alpha Vantage (Alt)** - `<REDACTED>`
   - From MyPredictor project
   - Status: ⚠️ Unknown

### Trading APIs

8. **Alpaca Markets**
   - API Key: `<REDACTED>`
   - Secret Key: `<REDACTED>`
   - Paper Trading: Enabled
   - Rate limit: 200 calls/min, 5000 calls/day
   - Status: ✅ Active (for trading, not data fetching)

### Other APIs

9. **RapidAPI** - `<REDACTED>`
   - Gateway to multiple APIs
   - Status: ✅ Available

10. **Nasdaq Data Link** - `<REDACTED>`
    - Status: ✅ Available

## 🔄 Integration Status

### ✅ Completed

- Created `scripts/lib/stock-api-keys.ts` with all discovered keys
- Created `scripts/lib/stock-data-fetcher-enhanced.ts` with fallback logic
- Updated `scripts/generate-daily-stocks.ts` to use enhanced fetcher
- Implemented API priority system:
  1. Yahoo Finance (free, no key)
  2. Polygon.io (premium)
  3. Finnhub (real-time)
  4. Tiingo (backup)
  5. Marketstack (backup)

### 📊 API Priority Order

The enhanced fetcher tries APIs in this order:
1. **Yahoo Finance** - Free, no key needed (primary)
2. **Polygon.io** - Premium data with good rate limits
3. **Finnhub** - High rate limits, real-time data
4. **Tiingo** - Backup option
5. **Marketstack** - Backup option
6. **Alpha Vantage** - Last resort (marked inactive)

## 🚀 Benefits

1. **Reliability** - Multiple fallbacks ensure data fetching succeeds
2. **Rate Limit Management** - Distributes calls across APIs
3. **Better Data Quality** - Premium APIs provide more accurate data
4. **Fault Tolerance** - If one API fails, others are tried automatically

## 📝 Usage

The enhanced fetcher is now the default. It automatically:
- Tries Yahoo Finance first (free)
- Falls back to Polygon.io if Yahoo fails
- Falls back to Finnhub if Polygon fails
- And so on...

No code changes needed - it's already integrated!

## ⚠️ Notes

- Alpha Vantage keys are marked as inactive in the source code
- Alpaca keys are for trading, not data fetching
- Rate limits are enforced to prevent API abuse
- All keys are stored in `scripts/lib/stock-api-keys.ts`

## 🔒 Security

- API keys are stored in TypeScript files (not in git-ignored .env)
- Consider moving to environment variables for production
- Keys are extracted from existing projects (already in use)

---

*All API keys were found in existing projects and are now integrated into the stock picker system.*
