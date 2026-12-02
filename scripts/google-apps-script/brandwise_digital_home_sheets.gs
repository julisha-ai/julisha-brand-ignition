/**
 * ============================================================================
 * BrandWise™ Digital Home Snapshot — Enterprise Google Sheets Intake Receiver
 * Julisha Solutions (https://julishasolutions.com/)
 * ============================================================================
 * Features:
 *  - Concurrency-safe row locking via LockService (15s waitLock)
 *  - Server-to-server shared secret verification via PropertiesService
 *  - Idempotent reference_id deduplication (prevents double rows on retries)
 *  - 30-day rolling domain check (enforces 1 free Tier-0 Snapshot/domain/30d)
 *  - Formula injection neutralization (CWE-1236) on every untrusted cell
 *  - Auto-provisioned "Audit Requests" & "Pipeline Summary" tabs with dropdowns
 *  - Optional instant executive notification email with Antigravity CLI snippet
 */

const SHEET_NAME = "Audit Requests";
const SUMMARY_SHEET_NAME = "Pipeline Summary";

const HEADERS = [
  "Reference ID",
  "Submitted At (UTC)",
  "Pipeline Status",
  "Requested Tier",
  "Target Website URL",
  "Normalized Domain",
  "30-Day Duplicate Flag",
  "Industry Archetype",
  "Jurisdictions",
  "Company / Brand",
  "Contact Name",
  "Work Email",
  "WhatsApp / Phone",
  "Primary Goal",
  "Competitor URL",
  "Kenya DPA Consent",
  "Source Path",
  "Observable Score (0-100)",
  "Coverage Tier",
  "QA / Delivery Notes",
];

const PIPELINE_STATUSES = [
  "NEW",
  "TRIAGING",
  "AUDITING",
  "QA_REVIEW",
  "SNAPSHOT_SENT",
  "UPGRADED_TIER_1",
  "UPGRADED_TIER_2",
  "UPGRADED_TIER_3",
  "ARCHIVED",
];

/**
 * Run this once manually from the Apps Script editor after pasting to initialize
 * the workbook structure, styling, status dropdowns, and KPI summary sheet.
 */
function setupBrandWiseSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
  }

  // Configure Headers
  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange
    .setBackground("#060913")
    .setFontColor("#FFD700")
    .setFontWeight("bold")
    .setFontSize(10)
    .setVerticalAlignment("middle")
    .setWrap(true);
  sheet.setRowHeight(1, 36);
  sheet.setFrozenRows(1);

  // Column widths for crisp scannability
  const widths = [
    155, 175, 145, 155, 250, 180, 155, 185, 140, 180, 160, 210, 150, 280, 220, 130, 180, 155, 140, 260,
  ];
  for (let i = 0; i < widths.length; i++) {
    sheet.setColumnWidth(i + 1, widths[i]);
  }

  // Data validation dropdown for Pipeline Status column (Column C = 3)
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(PIPELINE_STATUSES, true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 3, 998, 1).setDataValidation(statusRule);

  // Conditional formatting highlights
  const rules = [];
  const fullDataRange = sheet.getRange(2, 1, 998, HEADERS.length);
  const statusColRange = sheet.getRange(2, 3, 998, 1);
  const dupColRange = sheet.getRange(2, 7, 998, 1);

  rules.push(
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("NEW")
      .setBackground("#FEF3C7")
      .setFontColor("#92400E")
      .setRanges([statusColRange])
      .build()
  );
  rules.push(
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("SNAPSHOT_SENT")
      .setBackground("#DCFCE7")
      .setFontColor("#166534")
      .setRanges([statusColRange])
      .build()
  );
  rules.push(
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextContains("UPGRADED")
      .setBackground("#DBEAFE")
      .setFontColor("#1E40AF")
      .setRanges([statusColRange])
      .build()
  );
  rules.push(
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("YES - WITHIN 30D")
      .setBackground("#FEE2E2")
      .setFontColor("#991B1B")
      .setRanges([dupColRange])
      .build()
  );
  sheet.setConditionalFormatRules(rules);

  // Build / Refresh Executive Pipeline Summary tab
  let summary = ss.getSheetByName(SUMMARY_SHEET_NAME);
  if (!summary) {
    summary = ss.insertSheet(SUMMARY_SHEET_NAME, 1);
  }
  summary.clear();
  summary.getRange("A1:B1").setValues([["BrandWise Digital Home Snapshot — Live KPI Telemetry", "Count"]]);
  summary
    .getRange("A1:B1")
    .setBackground("#060913")
    .setFontColor("#FFD700")
    .setFontWeight("bold");
  summary.setRowHeight(1, 34);

  const summaryRows = [
    ["Total Snapshot Requests", `=COUNTA('${SHEET_NAME}'!A2:A)`],
    ["New / Pending Triage", `=COUNTIF('${SHEET_NAME}'!C2:C, "NEW")`],
    ["Currently Auditing / QA Review", `=COUNTIF('${SHEET_NAME}'!C2:C, "AUDITING")+COUNTIF('${SHEET_NAME}'!C2:C, "QA_REVIEW")`],
    ["Snapshots Delivered", `=COUNTIF('${SHEET_NAME}'!C2:C, "SNAPSHOT_SENT")`],
    ["Upgraded to Paid Tier (1/2/3)", `=COUNTIF('${SHEET_NAME}'!C2:C, "UPGRADED*")`],
    ["Flagged 30-Day Repeat Domains", `=COUNTIF('${SHEET_NAME}'!G2:G, "YES - WITHIN 30D")`],
  ];
  summary.getRange(2, 1, summaryRows.length, 2).setValues(summaryRows);
  summary.setColumnWidth(1, 280);
  summary.setColumnWidth(2, 120);

  return { sheet, summary };
}

/**
 * Healthcheck endpoint for curl/monitoring verification.
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: "BrandWise Digital Home Snapshot Intake",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
}

/**
 * Hardened POST receiver for Netlify Function & Supabase Edge Function proxies.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (err) {
    return jsonResponse({ ok: false, error: "LOCK_TIMEOUT", details: String(err) });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "EMPTY_BODY" });
    }

    const payload = JSON.parse(e.postData.contents);
    const props = PropertiesService.getScriptProperties();
    const expectedSecret = props.getProperty("BRANDWISE_SHARED_SECRET") || "";

    if (expectedSecret && payload.sharedSecret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "UNAUTHORIZED" });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet || sheet.getLastRow() === 0) {
      sheet = setupBrandWiseSheet().sheet;
    }

    const refId = sanitizeCellText(payload.referenceId || generateFallbackRefId(), 64);
    const domainNorm = sanitizeCellText(String(payload.domainNormalized || "").toLowerCase(), 180);

    // 1. Idempotency check by Reference ID (prevents duplicates on proxy retries)
    const lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      const existingRefs = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < existingRefs.length; i++) {
        if (String(existingRefs[i][0]).trim() === refId) {
          return jsonResponse({
            ok: true,
            idempotentHit: true,
            referenceId: refId,
            rowNumber: i + 2,
            duplicateWithin30Days: false,
          });
        }
      }
    }

    // 2. Rolling 30-day normalized domain check (Tier-0 free limit enforcement telemetry)
    let duplicateWithin30Days = false;
    if (domainNorm && lastRow >= 2) {
      const thirtyDaysAgoMs = Date.now() - 30 * 24 * 60 * 60 * 1000;
      const existingRows = sheet.getRange(2, 2, lastRow - 1, 5).getValues(); // B (date) .. F (normalized domain)
      for (let i = 0; i < existingRows.length; i++) {
        const rowDateRaw = existingRows[i][0];
        const rowDomain = String(existingRows[i][4] || "").trim().toLowerCase();
        const rowMs = rowDateRaw ? new Date(rowDateRaw).getTime() : 0;
        if (rowDomain === domainNorm && rowMs >= thirtyDaysAgoMs) {
          duplicateWithin30Days = true;
          break;
        }
      }
    }

    const jurisdictionsList = Array.isArray(payload.jurisdictions)
      ? payload.jurisdictions.join(", ")
      : String(payload.jurisdictions || "KE");

    const rowValues = [
      refId,
      sanitizeCellText(payload.submittedAt || new Date().toISOString(), 64),
      "NEW",
      sanitizeCellText(payload.auditTier || "tier_0_snapshot", 48),
      sanitizeCellText(payload.websiteUrl || "", 320),
      domainNorm,
      duplicateWithin30Days ? "YES - WITHIN 30D" : "NO",
      sanitizeCellText(payload.industryArchetype || "", 64),
      sanitizeCellText(jurisdictionsList, 120),
      sanitizeCellText(payload.company || "", 160),
      sanitizeCellText(payload.fullName || "", 120),
      sanitizeCellText(payload.email || "", 160),
      sanitizeCellText(payload.phone || "", 60),
      sanitizeCellText(payload.primaryGoal || "", 600),
      sanitizeCellText(payload.competitorUrl || "", 320),
      payload.dpaConsent ? "GRANTED (KE DPA 2019)" : "NO",
      sanitizeCellText(payload.sourcePath || "/brandwise/digital-home-snapshot", 120),
      "", // Observable Score (0-100) — populated after Phase 1 audit
      "", // Coverage Tier — HIGH_COVERAGE / PARTIAL_COVERAGE / LOW_COVERAGE_RESTRICTED
      "", // QA / Delivery Notes
    ];

    sheet.appendRow(rowValues);
    const insertedRow = sheet.getLastRow();

    // Ensure status validation applies to newly appended row if beyond initial 1000
    const statusCell = sheet.getRange(insertedRow, 3);
    const statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(PIPELINE_STATUSES, true)
      .setAllowInvalid(false)
      .build();
    statusCell.setDataValidation(statusRule);

    // 3. Optional instant executive notification email
    const notifyEmail = props.getProperty("NOTIFICATION_EMAIL") || "";
    if (notifyEmail) {
      sendExecutiveNotificationEmail(notifyEmail, {
        refId,
        websiteUrl: payload.websiteUrl || "",
        domainNorm,
        archetype: payload.industryArchetype || "",
        auditTier: payload.auditTier || "tier_0_snapshot",
        company: payload.company || "",
        fullName: payload.fullName || "",
        email: payload.email || "",
        phone: payload.phone || "",
        jurisdictions: jurisdictionsList,
        primaryGoal: payload.primaryGoal || "",
        duplicateWithin30Days,
        sheetUrl: ss.getUrl(),
      });
    }

    return jsonResponse({
      ok: true,
      referenceId: refId,
      rowNumber: insertedRow,
      duplicateWithin30Days,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: "PROCESSING_ERROR",
      details: err instanceof Error ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Neutralizes spreadsheet formula injection (CWE-1236) and strips invisible/bidi control chars.
 */
function sanitizeCellText(raw, maxLen) {
  let str = String(raw == null ? "" : raw)
    .replace(/[\u200B-\u200D\u00AD\uFEFF\u202A-\u202E]/g, "")
    .trim()
    .slice(0, maxLen || 500);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = "'" + str;
  }
  return str;
}

function generateFallbackRefId() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `BWA-${y}${m}${d}-${rand}`;
}

function sendExecutiveNotificationEmail(recipient, info) {
  try {
    const subject = `[BrandWise Audit Queue] ${info.refId} — ${info.domainNorm} (${info.auditTier})`;
    const body = [
      `New BrandWise Digital Home Snapshot Request`,
      `==================================================`,
      `Reference ID:        ${info.refId}`,
      `Target Website URL:  ${info.websiteUrl}`,
      `Industry Archetype:  ${info.archetype}`,
      `Requested Depth:     ${info.auditTier}`,
      `30-Day Duplicate:    ${info.duplicateWithin30Days ? "YES (verify manual override)" : "No (first scan in 30d)"}`,
      `Jurisdictions:       ${info.jurisdictions}`,
      ``,
      `Client Details`,
      `--------------------------------------------------`,
      `Company / Brand:     ${info.company}`,
      `Contact Name:        ${info.fullName}`,
      `Work Email:          ${info.email}`,
      `WhatsApp / Phone:    ${info.phone || "Not provided"}`,
      `Primary Goal:        ${info.primaryGoal || "Not specified"}`,
      ``,
      `Phase 1 Execution Quickstart (Antigravity Local Skill)`,
      `--------------------------------------------------`,
      `Run /digital-home-website-auditor on: ${info.websiteUrl} (archetype: ${info.archetype})`,
      `Google Sheet Ledger: ${info.sheetUrl}`,
    ].join("\n");

    MailApp.sendEmail({
      to: recipient,
      subject,
      body,
    });
  } catch (e) {
    // Non-fatal: row already safely persisted in Sheets
    Logger.log("Notification email skipped: " + e);
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
