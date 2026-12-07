# 666 UNIVERSAL CODEFORGE — Shared Domain Routing Contract

Canonical public domain:

`https://webradio.666soundsdesign-broadcaster.com/`

## Core law

One public domain does **not** imply one repository, one runtime, or one deployment.

- DOMAIN_SHARED = TRUE
- REPOSITORY_SHARED = FALSE
- RUNTIME_SHARED = FALSE
- DEPLOYMENT_SHARED = FALSE
- WEBRADIO_REPO_AS_PROJECT_CONTAINER = FORBIDDEN

Each attached GitHub project receives a unique path such as `/project-a/`, but remains a separate repository with its own CI, code ownership and deployment target.

## Routing chain

`public domain -> 666 domain router -> unique path -> independent project deployment -> independent GitHub repository`

The router owns routing metadata only. It must not become a storage location for project source code.

## Required safety gates

1. unique route readback
2. repository identity readback
3. independent deployment target
4. route collision check
5. no copy of target project code into WebRadio repository
6. post-deploy route readback before promotion

Subdomains may be supported later without buying another registered domain, but shared-domain path routing is the default contract.
