# DexLoop public result tables

These CSVs transcribe Tables 3–7 of the 2026-12-17 DexLoop technical report. The `pdf_sha256` column identifies the exact published PDF. Results are author reported, not independently replicated. Percentages are on a 0–100 scale. These files contain aggregate public results only.

- `table-3.csv`: 16 single-task policies, each evaluated over 20 consecutive autonomous trials with frozen weights, no human intervention or online weight update. `successes` is the number of successful trials; `mean_milestone_score_percent` is distinct from final task success. The first 10 rows are the evaluated Table30 V2 subset; the next six are additional tasks. The report does not establish equivalence to an official multitask leaderboard protocol.
- `table-4.csv`: three workflows, three tasks. Each task and workflow has one training run and 20 final autonomous trials. `collection_hours` is operator collection time. `total_turnaround_hours` measures the complete workflow; DexLoop overlaps collection and training within its four-hour budget. These are separate runs from Table 3, even where task names match.
- `table-5.csv`: one shared four-task DM0.5 policy evaluated on training and held-out Dexmal Mirror robots. `delta_percentage_points` is held-out minus training-robot success. The separate π0.5 bagging experiment is not part of this table.
- `table-6.csv`: a separate offline baseline expanded from four to eight tasks; each reported task result uses ten evaluation trials. Original-task rows appear before and after expansion; added tasks have after-expansion rows only. This is not the Table 5 transfer run.
- `table-7.csv`: four 16-H200 partition configurations with 16 remote gateways and microbatch size 32. `inference_compute_seconds` is action inference compute; `median_client_end_to_end_seconds` includes the client path. These are cloud resource measurements, not physical robot control latency or interruption rates.

Success counts for Tables 3 and 4 are calculated exactly from the report percentages and the stated 20-trial denominator. The report PDF is at `../DexLoop.pdf`. Citation is in `DexLoop.bib`.
