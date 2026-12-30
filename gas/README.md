# GAS source for HomeworkVoice

This directory contains a configuration-safe public copy of the Google Apps Script (GAS) program used in the HomeworkVoice project.

## What it does

1. Receives a voice recording (WAV data encoded as Base64) from the M5Stack device through a GAS web app.
2. Sends the audio to the Wit.ai Speech API and receives the recognized Japanese text.
3. Uses functions in GAS to extract the task text and calculate a deadline.
4. Creates an all-day event in the user's default Google Calendar.
5. Writes a private operation record to a Google spreadsheet.

Wit.ai is used as an existing speech-recognition service. This project does not train a new speech-recognition model.

## Configuration

Do not put secrets or account-specific values in this repository.

In Apps Script, open **Project Settings → Script Properties** and add:

- \`WIT_AI_TOKEN\`: your Wit.ai server access token.
- \`SHEET_ID\`: the ID of the private spreadsheet used for the internal log.
- \`WEEKLY_TIMETABLE_JSON\`: a JSON object that describes the user's own timetable. Keys are JavaScript weekday numbers: Sunday=0, Monday=1, ..., Saturday=6.

Example format (replace these example subjects with your own timetable):

\`\`\`json
{"1":["Math"],"2":["English"],"3":["Science"],"4":["Japanese"],"5":["Social Studies"]}
\`\`\`

The example timetable is illustrative only. Do not use it as a real school timetable.

Set the Apps Script project time zone to \`Asia/Tokyo\`.

## Deploy as a web app

Deploy the script as a web app from the Apps Script **Deploy** menu. The deployment URL is private configuration and should not be committed to this repository.

For the M5Stack firmware, set the API base URL in the local configuration file. Keep Wi-Fi credentials and the deployment URL out of public commits.

## Important limitations

- The timetable is supplied by the user. The script does not automatically import school holidays, school events, closures, or temporary timetable changes.
- A date calculated from the weekly timetable must be checked against the actual school calendar.
- The script's task extraction is rule-based and depends on the wording being recognized correctly.
- The public source contains no access token, spreadsheet ID, web-app deployment URL, or Wi-Fi password.
