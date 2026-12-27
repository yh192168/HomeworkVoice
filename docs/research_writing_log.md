# Research and Writing Log

This file records changes to the research manuscript and evidence checks. It distinguishes source facts, code review, and conclusions that still require confirmation.

## 2026-12-27 — Manuscript revision and survey-data audit

### Repository state reviewed
- Repository: https://github.com/yh192168/HomeworkVoice
- Manuscript before this revision: `docs/research_paper_draft.md`
- Previous manuscript commit: `222fa24076b7929c2bdd60ad6b7f679b5207fb07`

### Materials reviewed
- School research implementation plan.
- School research progress report.
- ISS Challenge interim poster.
- Survey workbook `宿題調査(3).xlsx` (reviewed privately; not copied into this public repository).
- Current repository firmware and server source: `HomeworkVoice_latest/src/main.cpp`, `src/audio.cpp`, `src/api.cpp`, and `server/main.py`.

### Survey-data checks
- Recomputed the 35 rows marked 「あり」 in the workbook.
- Verified the 24 distinct dates containing at least one notice.
- Recomputed methods: oral 23, printed handout 10, Web 2.
- Recomputed the 「次回」 deadline count: 26.
- Recomputed subject totals; they sum to 35 and match the progress report.
- Found 434 non-empty timetable records across 70 dates in the workbook.
- Found an unresolved mismatch: the progress report and interim poster state 403 lessons across 65 days. The workbook spans 2026-04-20 through 2026-07-24 and contains 434 rows across 70 dates. The progress report also has a date discrepancy: its chronology says 2026-04-20, while another passage says 2026-04-10.
- Did not infer which rows or dates explain the difference. Removed the unsupported all-lesson percentage from the manuscript.

### Implementation verification
- Reviewed current code, not physical-device test logs.
- Confirmed code paths for button-triggered recording, RMS monitoring, WAV upload, Japanese Whisper transcription, and generated speech playback.
- Server response currently labels the operation as diagnostic and returns transcript text; no task-field extraction, deadline normalization, task persistence, or homework-list view was found in the reviewed code.
- Code review does not prove that the hardware setup was successfully tested during this revision.

### Files changed
- Updated `docs/research_paper_draft.md` to the second draft: explicit data-source handling, complete method/deadline/subject tables, additional findings about supplies and related materials, limitations, and corrected conclusion.
- Added `docs/research_data_audit.md` with counts, arithmetic, source comparison, and unresolved discrepancies.
- Added this writing log.

### Verification
- Method counts sum to 35.
- Deadline counts sum to 35.
- Subject counts sum to 35.
- The workbook contains 70 distinct dates and 434 non-empty records.
- No duplicate date-and-period keys were found in the workbook.
- The mismatch between the report and workbook remains unresolved; it is deliberately disclosed rather than guessed.

### Remaining work
- Resolve the 65-day/403-lesson versus 70-date/434-row discrepancy from original attendance or timetable records.
- Confirm whether a paper-planner comparison experiment was actually conducted, and locate dated raw measurements before reporting any result.
- Confirm actual device operation from dated build/serial/test logs.
- Verify final school paper specifications and required structure.
- Confirm exact library, model, firmware, and hardware versions before completing the references.
