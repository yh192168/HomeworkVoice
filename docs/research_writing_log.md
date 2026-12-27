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


## 2026-12-27 — Archived prototype review and experiment-record preparation

### Additional Library sources reviewed
- `HomeworkVoice 完成プロジェクト.zip` (17,638 bytes; saved 2026-08-05).
- `HomeworkVoice 音声認識・Teamsカレンダー対応版.zip` (25,195 bytes; saved 2026-08-05).
- `HomeworkVoice Atom VoiceS3R完成版.zip` (29,563 bytes; saved 2026-08-05).

These are separate historical source snapshots, not the same as the current public main branch.

### Archived source findings
- First archive: FastAPI, SQLite, homework CRUD, and a serial/text-based multi-step conversation flow; README states Japanese speech recognition and TTS are not implemented in that snapshot.
- Second archive: adds faster-whisper transcription, a WAV upload route, and Microsoft Graph calendar integration code.
- Third archive: contains Atom VoiceS3R recording code, Whisper transcription, SQLite homework storage, multi-step add/list/complete dialog, macOS TTS, and Microsoft Graph calendar integration code.
- The conversation flow stores subject, deadline, and content one field at a time; it is not general extraction of all fields from one unconstrained sentence.
- Its deadline normalizer supports 今日, 明日, 明後日, and explicit month/day strings. No implementation was found for resolving 「次回」 from a school timetable or holidays.
- No homework category or related-material fields were found in the final archive's model.
- The final archive has an HTTP delete endpoint and a partial delete conversation handler, but the reviewed command-entry path did not reach that delete state; the README and source are not fully aligned.

### Executed checks
- Executed the final archive's `tests/test_api.py` in an isolated temporary directory: 1 test passed.
- Optional modules missing from the test environment (faster-whisper and MSAL) were stubbed only because the tested text API route did not invoke them. This test does not verify voice transcription, TTS, Teams, or hardware.
- Python source syntax compilation: 7 files in archive 1, 10 in archive 2, 12 in archive 3; zero syntax errors.
- No PlatformIO firmware build, device flash, physical recording, live Whisper inference, or Microsoft Graph login/calendar request was performed.

### Files added or updated
- Updated `docs/research_paper_draft.md` to distinguish archived software snapshots from the current public main branch.
- Added `docs/prototype_archive_audit.md` with source/version comparison and test boundaries.
- Added `docs/comparison_experiment_record_template.md` as a blank data-collection template. It contains no experimental results.
- Updated the second-draft checklist.

### New unresolved items
- Determine which software snapshot was used for any actual device trial or comparison study.
- Locate dated raw comparison data, if the planned paper-planner experiment was conducted.
- Locate actual hardware logs and real Whisper/TTS/Teams operation records.
- Reconcile the original workbook's 70 dates / 434 rows with the report's 65 days / 403 lessons.


## 2026-12-27 — Revised manuscript based on the selected survey workbook

### Manuscript revision
- Replaced `docs/research_paper_draft.md` with the revised manuscript prepared in this conversation.
- Reorganized the paper around the survey findings, design requirements, code-level prototype review, discussion, and conclusion.
- The manuscript uses the selected workbook `宿題調査_祝日休日除外_オンライン授業記載.xlsx`: 65 days, 403 lessons, 35 notices, 24 notice-days.
- Reported method counts: oral 23, printed handout 10, Web 2.
- Reported deadline count: 「次回」26/35.
- Reported additional content findings: 15 subjects, 8 notices related to items to bring, and 6 notices explicitly referring to separate materials.
- The manuscript distinguishes the current public `main` source from historical ZIP snapshots. Code presence is not described as proof of successful hardware or external-service operation.
- The paper-planner comparison experiment has not been conducted. No comparison results or claims of superiority are reported.
- Added an English abstract and retained a pending author-grade field for completion by the author.

### Dataset version note
- The previously audited work file `宿題調査(3).xlsx` contained 70 dates / 434 rows.
- The newly selected workbook `宿題調査_祝日休日除外_オンライン授業記載.xlsx` contains 65 days / 403 lessons and matches the progress report and interim poster on those totals.
- The cause of the difference between workbook versions has not been established. The manuscript consistently uses the selected 65-day / 403-lesson version; it does not claim to have explained the older file's difference.
- Updated `docs/research_data_audit.md` with this source-selection decision and its limitations.

### Remaining checks
- Verify the bibliographic details and source versions before final submission.
- Complete the author-grade field and confirm the final school formatting/page requirements.
- Preserve the planned comparison as future work until an actual experiment and dated measurements exist.
- Hardware operation remains unverified without dated build, flash, serial, and end-to-end test records.


## 2026-12-27 — Corrected prototype operation status from researcher confirmation

### Correction to the previous evidence assessment

The prior draft placed too much weight on what could be inferred from the public `HomeworkVoice_latest` folder and the three archived ZIP files. That was incomplete: the repository also documents the M5Stack → GAS → Wit.ai → Google Calendar / Google Sheets workflow, and the researcher has now explicitly confirmed that this is their own program, that they built and used the M5Stack prototype, and that the integrated workflow was tested and operates.

### Confirmed operational facts incorporated into the paper
- HomeworkVoice is the researcher's own project and source code.
- The physical prototype is based on M5Stack AtomS3R / M5Atomic-EchoBase (VoiceS3R).
- The device sends recorded audio to a Google Apps Script web app.
- GAS forwards the audio to Wit.ai for speech recognition and natural-language analysis.
- The project uses the recognized intent / entities, including the documented `add_homework`, `task_name`, and `wit/datetime` fields.
- GAS processes the returned JSON and connects to Google Calendar and Google Sheets for deadline/event and task-history/status handling.
- The researcher confirms actual use of the prototype and successful operation of the integrated flow.

### Important limits retained
- This confirmation establishes qualitative operational use; it does not provide a measured recognition accuracy, error rate, response latency, network failure rate, or long-duration reliability result.
- A paper-planner comparison result has not been supplied or verified, so no comparative superiority claim is made.
- The repo's local FastAPI / faster-whisper code is a separate diagnostic/development path. It must not be presented as the only system architecture used by the project.
- GAS deployment scripts, Wit.ai app configuration, API tokens, and private endpoint information should not be committed publicly.

### Files updated
- `README.md`: added the actual working M5Stack / GAS / Wit.ai architecture and explained the separate diagnostic code path.
- `docs/research_paper_draft.md`: updated to the third draft, describing actual prototype use and the cloud integration, while keeping performance evaluation separate.
- `docs/prototype_archive_audit.md`: clarified that the ZIP audit did not assess the live GAS/Wit.ai deployment.


### Final consistency pass — 2026-12-27

- Updated the root README to make the active M5Stack → GAS → Wit.ai → Google Calendar / Google Sheets route explicit.
- Separated the local FastAPI / Whisper diagnostic path from the working cloud-connected prototype.
- Clarified that the prototype depends on Wi-Fi and cloud services; “no local PC/server required” does not mean offline standalone operation.
- Corrected the Apps Script reference in the manuscript to the official `SpreadsheetApp` documentation.
- Rechecked the paper's statements: physical prototype use and basic operation are stated as confirmed; recognition accuracy, latency, failure rate, and paper-planner comparison are still marked as not quantitatively measured.
