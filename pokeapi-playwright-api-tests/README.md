# PokeAPI Playwright API Tests

This directory contains comprehensive API tests for the PokeAPI using Playwright.

## Documentation

- **[Test Plan](./TEST_PLAN.md)** - Comprehensive test plan with test cases, coverage, and execution strategy
- **[Test Cases CSV](./test_cases.csv)** - Exportable CSV file with all test cases
- **[Test Cases CSV (Detailed)](./test_cases_detailed.csv)** - Detailed CSV with request bodies and validation requirements
- **[README](./README.md)** - This file (quick start guide)

## Structure

```
pokeapi-playwright-api-tests/
├── playwright.config.ts    # Playwright configuration
├── tests/
│   └── methods/            # Tests organized by HTTP method
│       ├── get.spec.ts     # GET method tests
│       ├── post.spec.ts    # POST method tests
│       ├── put.spec.ts     # PUT method tests
│       ├── patch.spec.ts   # PATCH method tests
│       └── delete.spec.ts  # DELETE method tests
├── utils/
│   ├── constants.ts        # Shared constants (BASE_URL, ENDPOINTS)
│   └── validators.ts       # Response validation helpers
└── README.md               # This file
```

## Test Coverage

### GET Method Tests (10 tests)
- Pokemon endpoints (by name, ID, pagination)
- Move endpoints
- Ability endpoints (including chained requests)
- Type endpoints
- Negative test cases (404, 400 errors)

### POST Method Tests (4 tests)
- Tests that POST operations are not supported (returns 404)
- Various endpoints and payloads

### PUT Method Tests (5 tests)
- Tests that PUT operations are not supported (returns 404)
- Full resource updates with different payloads

### PATCH Method Tests (5 tests)
- Tests that PATCH operations are not supported (returns 404)
- Partial resource updates

### DELETE Method Tests (8 tests)
- Tests that DELETE operations are not supported (returns 404)
- Various resource types and scenarios

**Total: 32 tests**

## Running Tests

From the project root:

```bash
npm test
```

To view the HTML report:

```bash
npm run report
```

## Configuration

The Playwright configuration is located in `playwright.config.ts` and includes:
- Base URL: `https://pokeapi.co/api/v2`
- HTML reporter
- Parallel test execution
- Retry logic for CI environments

## Utilities

### Constants (`utils/constants.ts`)
- `BASE_URL`: Base URL for PokeAPI
- `ENDPOINTS`: Object containing all endpoint paths

### Validators (`utils/validators.ts`)
- `expectPokemonShape()`: Validates Pokemon response structure
- `expectAbilityShape()`: Validates Ability response structure
- `expectMoveShape()`: Validates Move response structure

## Notes

- PokeAPI is a read-only API, so POST, PUT, PATCH, and DELETE operations return 404 (not 405)
- All tests verify the correct HTTP status codes and response structures
- Tests are organized by HTTP method for easy maintenance and navigation
