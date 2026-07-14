# Golden Repository: Intentional Failure

## Purpose

**Never succeeds initially.** Validates the self-healing workflow.

## Contains

- Broken startup ordering
- Missing environment variables
- Broken API URL

## Expected Workflow

1. Compiler succeeds
2. Runtime fails
3. Healing activates
4. Patch generated
5. Re-run succeeds

## Artifacts

- Failure overlay
- Healing diff
- Recovered screenshot

## Result

**Validates healing.**
