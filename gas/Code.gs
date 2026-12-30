/**
 * HomeworkVoice - Google Apps Script (public configuration-safe version)
 *
 * Required Script Properties:
 *   WIT_AI_TOKEN             Wit.ai server access token
 *   SHEET_ID                 ID of the private log spreadsheet
 *   WEEKLY_TIMETABLE_JSON    JSON object: {"1":["数学"],"2":["英語"],...}
 *
 * Set the Apps Script project time zone to Asia/Tokyo.
 * Do not put tokens, spreadsheet IDs, Wi-Fi passwords, or deployment URLs
 * in this public source file.
 */

const SHEET_NAME = "シート1";
const TIMEZONE = "Asia/Tokyo";

function doGet() {
  return ContentService.createTextOutput("HomeworkVoice GAS OK");
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("POSTデータがありません");
    }

    const data = JSON.parse(e.postData.contents);
    let transcript = String(data.text || "").trim();

    if (data.audio_base64) {
      transcript = recognizeWithWit_(data.audio_base64);
    }
    if (!transcript) {
      throw new Error("音声認識結果が空です");
    }

    const today = getJapanToday_();
    const due = extractDueDate_(transcript, today);
    if (!due) {
      throw new Error("期限を認識できません: " + transcript);
    }

    const task = extractTask_(transcript);
    if (!task) {
      throw new Error("課題名を認識できません");
    }

    // The log sheet is an internal record. The user-facing deadline view
    // is Google Calendar.
    const props = PropertiesService.getScriptProperties();
    const sheetId = props.getProperty("SHEET_ID");
    if (!sheetId) {
      throw new Error("SHEET_IDがスクリプトプロパティに設定されていません");
    }

    const sheet = SpreadsheetApp.openById(sheetId).getSheetByName(SHEET_NAME);
    if (!sheet) {
      throw new Error("シートが見つかりません: " + SHEET_NAME);
    }

    sheet.appendRow([new Date(), task, due, "未完了"]);

    const dateParts = due.split("-");
    const eventDate = new Date(
      Number(dateParts[0]),
      Number(dateParts[1]) - 1,
      Number(dateParts[2]),
      12, 0, 0
    );

    const event = CalendarApp.getDefaultCalendar()
      .createAllDayEvent(task, eventDate);

    return ContentService
      .createTextOutput(JSON.stringify({
        ok: true,
        transcript: transcript,
        task: task,
        due: due,
        response_text: task + "を" + due + "の期限で登録しました",
        eventId: event.getId()
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        ok: false,
        error: String(err),
        response_text: "宿題を登録できませんでした"
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/** Send WAV audio to the existing Wit.ai Speech API and return its transcript. */
function recognizeWithWit_(base64Audio) {
  const token = PropertiesService.getScriptProperties()
    .getProperty("WIT_AI_TOKEN");
  if (!token) {
    throw new Error("WIT_AI_TOKENがスクリプトプロパティに設定されていません");
  }

  const audioBytes = Utilities.base64Decode(base64Audio);
  if (!audioBytes || audioBytes.length < 44) {
    throw new Error("WAVデータが不正です");
  }

  const response = UrlFetchApp.fetch(
    "https://api.wit.ai/speech?v=20200805",
    {
      method: "post",
      contentType: "audio/wav",
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/json"
      },
      payload: audioBytes,
      muteHttpExceptions: true
    }
  );

  const status = response.getResponseCode();
  const responseText = response.getContentText();
  if (status !== 200) {
    throw new Error("Wit.ai APIエラー: HTTP " + status + " " + responseText);
  }

  const result = JSON.parse(responseText);
  const transcript = result._text || result.msg_body || result.text || "";
  if (!transcript) {
    throw new Error("Wit.aiが音声を認識できませんでした");
  }
  return String(transcript).trim();
}

/** Return today's date in Japan Standard Time as yyyy-MM-dd. */
function getJapanToday_() {
  return Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd");
}

/** Convert the spoken deadline expression to yyyy-MM-dd. */
function extractDueDate_(text, today) {
  const base = parseDateString_(today);

  if (text.includes("明々後日") || text.includes("しあさって")) {
    return formatDate_(addDays_(base, 3));
  }
  if (text.includes("明後日") || text.includes("あさって")) {
    return formatDate_(addDays_(base, 2));
  }
  if (text.includes("明日") || text.includes("あした")) {
    return formatDate_(addDays_(base, 1));
  }
  if (text.includes("今日") || text.includes("きょう")) {
    return formatDate_(base);
  }

  let match = text.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
  if (match) {
    return makeValidatedDate_(
      Number(match[1]), Number(match[2]), Number(match[3])
    );
  }

  match = text.match(/(\d{1,2})月(\d{1,2})日/);
  if (match) {
    const year = Number(
      Utilities.formatDate(new Date(), TIMEZONE, "yyyy")
    );
    return makeValidatedDate_(
      year, Number(match[1]), Number(match[2])
    );
  }

  // The weekday calculation is based on the date when the voice input is made.
  const weekdayMatch = text.match(
    /(来週|今週)?(?:の)?(月|火|水|木|金|土|日)(?:曜日|曜)/
  );
  if (weekdayMatch) {
    const weekType = weekdayMatch[1] || "";
    const weekdayMap = {
      "日": 0, "月": 1, "火": 2, "水": 3,
      "木": 4, "金": 5, "土": 6
    };
    const targetDay = weekdayMap[weekdayMatch[2]];

    if (weekType === "来週") {
      const daysFromMonday = (base.getDay() + 6) % 7;
      const nextMonday = addDays_(base, 7 - daysFromMonday);
      return formatDate_(
        addDays_(nextMonday, targetDay === 0 ? 6 : targetDay - 1)
      );
    }

    if (weekType === "今週") {
      const daysFromMonday = (base.getDay() + 6) % 7;
      const thisMonday = addDays_(base, -daysFromMonday);
      return formatDate_(
        addDays_(thisMonday, targetDay === 0 ? 6 : targetDay - 1)
      );
    }

    const difference = (targetDay - base.getDay() + 7) % 7;
    return formatDate_(addDays_(base, difference));
  }

  if (text.includes("次回") || text.includes("次の授業")) {
    const subject = extractSubject_(text);
    if (!subject) {
      throw new Error("「次回」の期限を決める教科名が見つかりません");
    }
    const nextDate = findNextClassDate_(subject, today);
    if (!nextDate) {
      throw new Error("時間割から次の授業日を見つけられません: " + subject);
    }
    return nextDate;
  }

  return "";
}

/** Read the school timetable from Script Properties. Keys: 1=Mon ... 5=Fri. */
function getWeeklyTimetable_() {
  const raw = PropertiesService.getScriptProperties()
    .getProperty("WEEKLY_TIMETABLE_JSON");
  if (!raw) {
    throw new Error("WEEKLY_TIMETABLE_JSONが設定されていません");
  }
  const timetable = JSON.parse(raw);
  return timetable;
}

function findNextClassDate_(subject, today) {
  const base = parseDateString_(today);
  const timetable = getWeeklyTimetable_();

  for (let i = 1; i <= 14; i++) {
    const candidate = addDays_(base, i);
    const weekday = candidate.getDay();
    const subjects = timetable[String(weekday)] || timetable[weekday];
    if (subjects && subjects.includes(subject)) {
      return formatDate_(candidate);
    }
  }
  return "";
}

function extractSubject_(text) {
  const subjects = [
    "国際教養", "家庭科", "数学", "国語", "英語", "理科",
    "社会", "体育", "美術", "音楽", "技術", "書写",
    "道徳", "保健", "HR", "LE"
  ];
  for (const subject of subjects) {
    if (text.includes(subject)) return subject;
  }
  return "";
}

/** Remove deadline expressions from the transcript, leaving the task text. */
function extractTask_(text) {
  let task = text;
  task = task.replace(
    /明々後日|しあさって|明後日|あさって|明日|あした|今日|きょう/g, ""
  );
  task = task.replace(/\d{4}年\d{1,2}月\d{1,2}日/g, "");
  task = task.replace(/\d{1,2}月\d{1,2}日/g, "");
  task = task.replace(
    /来週(?:の)?[月火水木金土日](?:曜日|曜)|今週(?:の)?[月火水木金土日](?:曜日|曜)|[月火水木金土日](?:曜日|曜)/g,
    ""
  );
  task = task.replace(/までに|まで|次回|次の授業/g, "");
  task = task.replace(/^[、，,\s]+|[、，,\s]+$/g, "");
  return task.trim();
}

function makeValidatedDate_(year, month, day) {
  const date = new Date(year, month - 1, day, 12, 0, 0);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    throw new Error("存在しない日付です");
  }
  return formatDate_(date);
}

function parseDateString_(value) {
  const parts = value.split("-");
  return new Date(
    Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 12, 0, 0
  );
}

function addDays_(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function formatDate_(date) {
  return Utilities.formatDate(date, TIMEZONE, "yyyy-MM-dd");
}
