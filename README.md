# task12-23MH1A0520

1️.  Project Title and Description
# Analytics API with Redis Caching and Rate Limiting

## Overview

This project implements a production-ready Analytics API designed to simulate a real-world business intelligence backend. It provides aggregated daily and hourly metrics with Redis-based caching and distributed rate limiting to ensure performance and resilience.

The system demonstrates:
- Cache-Aside Pattern using Redis
- Sliding Window Rate Limiting
- API Key Authentication
- Dockerized multi-service architecture
- Unit and Integration Testing
2.  Architecture Overview
## Architecture Overview

The backend follows a modular layered architecture:

- **Routes Layer** – Handles HTTP requests and input validation.
- **Service Layer** – Contains business logic and mock data aggregation.
- **Middleware Layer** – Handles authentication, caching, and rate limiting.
- **Infrastructure Layer** – Redis client and environment configuration.

### Caching Strategy
Cache-Aside Pattern:
1. Check Redis
2. If HIT → return cached result
3. If MISS → compute result and store in Redis

### Rate Limiting
Sliding Window Log algorithm using Redis Sorted Sets.

3️. Setup Instructions
## Setup Instructions

1. Clone the Repository

```bash
git clone https://github.com/your-username/analytics-api.git
cd analytics-api

2. Create Environment File

Copy .env.example:

cp .env.example .env

3. Build and Start Services
docker-compose up --build

API will be available at:
http://localhost:8080


---

4.  Running Tests

```md
## Running Tests

To execute tests inside Docker:

```bash
docker-compose run analytics-api npm test

Or locally:

npm test

---

5️. API Endpoints Documentation

Document clearly like this:

---

# GET /api/v1/metrics/daily

### Description
Returns aggregated daily metrics.

### Query Parameters

| Parameter | Type | Required | Description |
|------------|------|----------|-------------|
| start_date | YYYY-MM-DD | No | Start of range |
| end_date | YYYY-MM-DD | No | End of range |

### Example Request

```bash
curl "http://localhost:8080/api/v1/metrics/daily?start_date=2026-01-01&end_date=2026-01-10"
Example Response
{
  "status": "success",
  "data": [
    {
      "date": "2026-01-01",
      "users_active": 120,
      "page_views": 1500,
      "revenue": 250.75
    }
  ]
}
Possible Status Codes
Code	Meaning
200	Success
400	Invalid date format
429	Rate limit exceeded

Do the same for:

GET /metrics/hourly

POST /cache/invalidate

6️.  Environment Variables Section
## Environment Variables

| Variable | Description | Example |
|----------|------------|---------|
| PORT | API port | 8080 |
| REDIS_URL | Redis connection URL | redis://redis:6379 |
| API_KEY | Secret key for protected endpoints | your_secret_key |
| CACHE_TTL_SECONDS | Cache expiration time | 300 |
| RATE_LIMIT_REQUESTS | Max requests per window | 10 |
| RATE_LIMIT_WINDOW_SECONDS | Window duration | 60 |