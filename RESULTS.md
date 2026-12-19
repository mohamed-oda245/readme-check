# README check

Ran on 2026-12-19: 13 of 14 repos ran the exact command their README gives a stranger and it succeeded.

| repo | README claim | result |
| --- | --- | --- |
| mohamed-oda245/crop-plan-optimiser | 13 checks | pass |
| mohamed-oda245/baton | 27 unit tests | pass |
| mohamed-oda245/clinic-whatsapp-assistant | 75 conversations, 8 webhook checks | pass |
| mohamed-oda245/lane-intent | 67 checks | pass |
| mohamed-oda245/arabizi-intent-classifier | 10 tests | pass |
| mohamed-oda245/clinic-rag-pipeline | 13 tests | pass |
| mohamed-oda245/realestate-reco | 38 checks | fail at `python3 -m tests.test_all` |
| mohamed-oda245/clinic-voice-receptionist | 21 calls, 86 turns | pass |
| mohamed-oda245/n8n-automation-workflows | 11 checks | pass |
| mohamed-oda245/review-request-feedback-router | 14 checks | pass |
| mohamed-oda245/rag-retrieval-baseline | 5 tests, recall@3 1.0 | pass |
| mohamed-oda245/ad-performance-reporting-pipeline | 6 tests | pass |
| mohamed-oda245/shiftrelay | 17 tests | pass |
| mohamed-oda245/the5vs-lane-demos | 1079 conversation checks | pass |

## What failed
- mohamed-oda245/realestate-reco: `python3 -m tests.test_all` ->     s = {lid: float(u @ items[idx[lid]].T) for lid in cands} |               ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ | TypeError: only 0-dimensional arrays can be converted to Python scalars
