# Cafek Architecture Notes

## Core Modules (planned)

- `ingestion`: Parse and normalize investment reports and filings.
- `valuation`: DCF, comparables, and scenario sensitivity calculators.
- `strategy`: Portfolio profile, constraints, and scoring model.
- `recommendation`: Rank opportunities with explainability.

## Data Flow (planned)

1. Upload report and metadata.
2. Extract financial and qualitative signals.
3. Generate valuation outputs by model.
4. Simulate scenarios using strategy constraints.
5. Return ranked recommendations with rationale.

## Persistence

Neon (Postgres) is the primary datastore. Start with:

- companies
- reports
- valuation_runs
- strategy_profiles
- scenario_results
