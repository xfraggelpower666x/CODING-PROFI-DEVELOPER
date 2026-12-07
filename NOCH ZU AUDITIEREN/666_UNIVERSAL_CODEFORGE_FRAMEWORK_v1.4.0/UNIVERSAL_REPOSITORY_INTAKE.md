# UNIVERSAL REPOSITORY INTAKE SYSTEM v1.1.0

Pipeline:

`TARGET REPO -> READ-ONLY DISCOVERY -> TECHNOLOGY DETECTION -> TOPOLOGY DETECTION -> CI/DEPLOYMENT DETECTION -> VALIDATION COMMAND DETECTION -> PROJECT CARD -> HUMAN/HOST REVIEW -> ATTACH -> FORCE DAEMON`

## Auto-discovered evidence

- repository remote, current HEAD and branch
- dominant code/language families
- common frameworks and package managers
- source/application roots
- test roots
- CI systems
- deployment/infrastructure paths and common deployment manifests
- existing validation commands from package metadata

## Never auto-assumed as authority

- production branch correctness
- deployment ownership
- protected business-critical paths
- mirror relationships
- secret locations or secret values
- permission to mutate source or deployment
- promotion/merge approval

These remain reviewable project-card fields.
