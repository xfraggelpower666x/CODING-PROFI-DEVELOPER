# ARCHEON Persisted Source Adapter Contract — v3.2.0

```text
MODULE_ID = ARCHEON-PERSISTED-SOURCE-ADAPTER-001
CORE_STORAGE_BINDING = NONE
PERSISTED_SOURCE_OPTIONAL = TRUE
```

ARCHEON remains storage-neutral.

A runtime may expose one or more persisted-source providers such as:

```text
CONNECTED_STORAGE
FILE_LIBRARY
DATABASE
REPOSITORY
EXTERNAL_STATE_SERVICE
OTHER_VERIFIED_PROVIDER
```

A provider becomes an authoritative source only after:

```text
PROVIDER_AVAILABLE
AUTHENTICATION_VERIFIED
TARGET_IDENTITY_VERIFIED
SCOPE_VERIFIED
RESOURCE_IDENTITY_VERIFIED
INTEGRITY_VERIFIED
RECENCY_EVALUATED
```

No provider is automatically "first" merely because of its product or storage type.

Writes additionally require the source/mutation safety gate and readback evidence
when the workflow requires verification.
