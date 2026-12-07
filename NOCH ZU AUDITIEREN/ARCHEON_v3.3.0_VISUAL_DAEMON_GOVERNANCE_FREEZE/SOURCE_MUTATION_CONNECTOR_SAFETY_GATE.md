# ARCHEON Source + Mutation + Connector Safety Gate — v3.2.0

```text
MODULE_ID = ARCHEON-SOURCE-MUTATION-SAFETY-001
SOURCE_PREFLIGHT = REQUIRED
WRITE_IDEMPOTENCY = REQUIRED_WHEN_SUPPORTED
TOOL_CAPABILITY_DISCOVERY = LIVE
```

## Source safety preflight

Before semantic integration, inspect applicable risks:

```text
ARCHIVE_INTEGRITY
PATH_SAFETY
SYMLINK_RISK
SECRET_RISK
SIZE_OR_RESOURCE_RISK
ORIGINAL_PRESERVATION
FILE_IDENTITY
```

Unsafe material is quarantined or held rather than silently integrated.

## Live tool capability discovery

Prior tool capability must not be assumed from an older chat or earlier session.

```text
DISCOVER_CURRENT_CAPABILITIES
-> VERIFY_REQUIRED_ACTION_EXISTS
-> VERIFY_AUTHENTICATION
-> VERIFY_TARGET_SCOPE
-> EXECUTE
```

## Account / target scope gate

Before external read/write operations:

```text
REQUESTED_TARGET_IDENTITY
-> CONNECTED_TARGET_IDENTITY
-> MATCH?
```

Mismatch:

```text
TARGET_SCOPE_MISMATCH -> BLOCK
```

No write is performed on a different account merely because the connector is active.

## Evidence taxonomy

These are distinct evidence classes:

```text
PROFILE_READ
RESOURCE_READ
CREATE
WRITE
READBACK
CONTENT_VERIFY
DELETE
DELETE_VERIFY
```

`PROFILE_READ` never proves `RESOURCE_READ` or `WRITE`.

## Transactional connector verification

Where the user requests a full reversible test:

```text
ACCOUNT_SCOPE_VERIFY
-> CAPABILITY_DISCOVERY
-> RESOURCE_READ
-> CREATE_TEST_ARTIFACT
-> WRITE_KNOWN_CONTENT
-> READBACK
-> CONTENT_VERIFY
-> DELETE_TEST_ARTIFACT
-> DELETE_VERIFY_IF_SUPPORTED
-> REPORT
```

No step receives PASS unless it actually executed and returned sufficient evidence.

## Write idempotency

When the provider supports idempotency:

```text
WRITE_INTENT
-> IDEMPOTENCY_KEY
-> WRITE
-> RECEIPT
```

If a write result is uncertain, verify existing state before retrying.

## Exact targeted patch contract

For exact text/file patching where applicable:

```text
BASE_HASH
EXPECTED_MATCH
EXPECTED_MATCH_COUNT
PATCH_DELTA
POST_PATCH_HASH
READBACK
```

Unexpected base hash or match count causes HOLD instead of broad replacement.
