# ACE → CODING PROFI R04 guarded integration report

## Results
- Live plugin baseline **read via Plugin Creator**: v0.87.5, `pluginrel_6b0268d75ee48191ad8db59c3f7a0d57`; 267 files in current release inventory.
- R03 existing 18 tests reproduced; R04 additionally tests input-size guard and the non-executable contract disclaimer. See `REGRESSION_R04.txt`.
- Only optional new plugin skill and reference proposed; all existing paths remain untouched.
- The Python adapter is **not** published or runnable in ChatGPT simply through a Markdown skill.
- Pre-change archive metadata and download URL were obtained, but downloading its bytes into the local runtime failed. Full immutable baseline backup thus could not be verified.
- No plugin mutation: `WRITE_BLOCKED`. No host acceptance or new-release readback is claimed.

## Release gate
Acquire and verify complete immutable baseline archive and hashes, read current release guard again, and only then consider a skill-only overlay update. Separately provision and test an authorized Python executor; otherwise describe the import as a supported contract and locally usable script, not a native plugin runtime feature.
