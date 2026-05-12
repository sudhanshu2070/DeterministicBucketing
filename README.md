# Backend-Controlled A/B Experimentation System

## Overview

A backend-driven experimentation system that deterministically assigns users to variants and persists assignments using SQLite.

## Architecture

Client
-> Express API
-> Assignment Service
-> SQLite

## Deterministic Assignment

Users are assigned using SHA-256 hashing:

hash(experiment_key + user_id) % 100

This guarantees:
- stable assignment
- restart consistency
- stateless assignment logic

## Run Locally

```bash
docker compose up --build
```

## Test

```bash
curl "localhost:8080/experiment?user_id=42"
```

## Health Check

```bash
curl "localhost:8080/health"
```

## Tradeoffs

- SQLite chosen for lightweight local persistence
- Deterministic hashing avoids state dependency
- Express used for simplicity and ecosystem maturity

## Future Improvements

- Weighted rollouts
- Multiple experiments
- Metrics endpoint
- Admin APIs