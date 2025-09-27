function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Report")
    .addItem("Send PDF", "sendReport")
    .addToUi();
}
function sendReport() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Verification: display the table name and ID
  Logger.log("Таблица: " + ss.getName());
  Logger.log("ID таблицы: " + ss.getId());

  // Export ONLY the sheet "Report"
  const sheetId = ss.getSheetByName("Report").getSheetId();
  const url = ss.getUrl().replace(/edit$/, '');
  const exportUrl = `${url}export?format=pdf&gid=${sheetId}`;
  const token = ScriptApp.getOAuthToken();
  const response = UrlFetchApp.fetch(exportUrl, {
    headers: { 'Authorization': 'Bearer ' + token }
  });

  const pdfBlob = response.getBlob().setName("Weekly_Sales_Report.pdf");

  // HTML-body
  const htmlBody = `
    <p><b>Hello!</b></p>
    <p>Please find attached the latest <b>Weekly Sales Report</b>.</p>
    <p style="color:green;">✔ Total Sales are updated automatically</p>
    <p>Best regards,<br>Automated Report System 📊</p>
  `;

  MailApp.sendEmail({
    to: "exxxxx@gmail.com",   // replace with your email
    subject: "Weekly Sales Report",
    body: "Your email client does not support HTML.", // fallback
    htmlBody: htmlBody,
    attachments: [pdfBlob]
  });
}
