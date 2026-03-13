function doGet(e) {
  return HtmlService.createHtmlOutput('Hello, world!');
}

function getData() {
  const sheet = SpreadsheetApp.openById('YOUR_SHEET_ID').getActiveSheet();
  const data = sheet.getDataRange().getValues();
  return data;
}

function addData(rowData) {
  const sheet = SpreadsheetApp.openById('YOUR_SHEET_ID').getActiveSheet();
  sheet.appendRow(rowData);
  return 'Row added successfully!';
}

function updateData(row, column, value) {
  const sheet = SpreadsheetApp.openById('YOUR_SHEET_ID').getActiveSheet();
  sheet.getRange(row, column).setValue(value);
  return 'Cell updated successfully!';
}

function deleteData(row) {
  const sheet = SpreadsheetApp.openById('YOUR_SHEET_ID').getActiveSheet();
  sheet.deleteRow(row);
  return 'Row deleted successfully!';
}