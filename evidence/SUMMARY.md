# Cypher run summary

- base commit: `cf19179e8e2fd54c601378cec9e0d21bb12b6fb1` (click 8.5.1)
- upstream commit used by the novelty gate: `08b803cf32ceb2ae6a772c62d5da42757a897d44`
- existing tests used as regression set: 2434
- tasks shipped: **5 / 5**, ideas proposed: 0, ideas rejected: 0
- authoring of the shipped tasks: pre-written drafts (Claude (Anthropic), written interactively in the Cursor IDE (2026-12-01))
- student (difficulty calibration) model: `gemini-3.5-flash-lite`

| task | area | source | feature tests | guards | mutants killed | student solve rate | difficulty | hardened |
|---|---|---|---|---|---|---|---|---|
| `click-choice-prefix-match-001` | types | Claude (Anthropic), written interactively in the Cursor IDE (2026-12-01), verified by Cypher gates | 15 | 4 | 18/18 (100%) | 2/3 | medium | False |
| `click-group-default-command-001` | core | Claude (Anthropic), written interactively in the Cursor IDE (2026-12-01), verified by Cypher gates | 18 | 5 | 29/30 (97%) | 2/3 | medium | False |
| `click-int-range-step-001` | types | Claude (Anthropic), written interactively in the Cursor IDE (2026-12-01), verified by Cypher gates | 12 | 4 | 30/30 (100%) | 3/3 | easy | False |
| `click-option-help-group-001` | core | Claude (Anthropic), written interactively in the Cursor IDE (2026-12-01), verified by Cypher gates | 12 | 4 | 15/15 (100%) | 2/3 | medium | False |
| `click-prompt-max-attempts-001` | termui | Claude (Anthropic), written interactively in the Cursor IDE (2026-12-01), verified by Cypher gates | 14 | 4 | 19/19 (100%) | 0/3 | hard | False |

## Open the underlying records

Each task has its own gate report, mutation results, calibration attempts, and official Harbor no-op/oracle reward files. The task package contains the instruction, tests, and reference solution.

| Task | Package | Gates | Mutations | Calibration | Harbor rewards |
|---|---|---|---|---|---|
| Choice prefix matching | [package](../tasks/click-choice-prefix-match-001) | [gates](click-choice-prefix-match-001/gates.json) | [mutations](click-choice-prefix-match-001/mutation.json) | [attempts](click-choice-prefix-match-001/calibration.json) | [no-op](harbor/click-choice-prefix-match-001/nop-reward.txt) · [oracle](harbor/click-choice-prefix-match-001/oracle-reward.txt) |
| Default group command | [package](../tasks/click-group-default-command-001) | [gates](click-group-default-command-001/gates.json) | [mutations](click-group-default-command-001/mutation.json) | [attempts](click-group-default-command-001/calibration.json) | [no-op](harbor/click-group-default-command-001/nop-reward.txt) · [oracle](harbor/click-group-default-command-001/oracle-reward.txt) |
| Integer range step | [package](../tasks/click-int-range-step-001) | [gates](click-int-range-step-001/gates.json) | [mutations](click-int-range-step-001/mutation.json) | [attempts](click-int-range-step-001/calibration.json) | [no-op](harbor/click-int-range-step-001/nop-reward.txt) · [oracle](harbor/click-int-range-step-001/oracle-reward.txt) |
| Option help groups | [package](../tasks/click-option-help-group-001) | [gates](click-option-help-group-001/gates.json) | [mutations](click-option-help-group-001/mutation.json) | [attempts](click-option-help-group-001/calibration.json) | [no-op](harbor/click-option-help-group-001/nop-reward.txt) · [oracle](harbor/click-option-help-group-001/oracle-reward.txt) |
| Prompt attempt limit | [package](../tasks/click-prompt-max-attempts-001) | [gates](click-prompt-max-attempts-001/gates.json) | [mutations](click-prompt-max-attempts-001/mutation.json) | [attempts](click-prompt-max-attempts-001/calibration.json) | [no-op](harbor/click-prompt-max-attempts-001/nop-reward.txt) · [oracle](harbor/click-prompt-max-attempts-001/oracle-reward.txt) |

The complete run is recorded in the [pipeline log](pipeline-run.log) and [verification report](verify.json). The [validation workflow](../.github/workflows/validate-tasks.yml) describes the clean-runner checks.

## Token usage (every real API call since the log started, including early failed experiments; see cache/usage.jsonl)

- `gemini-3-flash-preview`: 19 calls, 479,546 prompt tokens, 49,379 output tokens, 311 thinking tokens
- `gemini-3.5-flash-lite`: 67 calls, 2,068,683 prompt tokens, 121,309 output tokens, 228,343 thinking tokens
- `gemini-3.5-flash`: 1 calls, 51,108 prompt tokens, 2,112 output tokens, 10,469 thinking tokens
