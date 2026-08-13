function resetAllRowHeights() {
  const sheet = SpreadsheetApp.getActiveSheet();
  resetSheetRowHeights_(sheet);
}


function resetSheetRowHeights_(sheet) {
  if (!sheet) return;
  if (sheet.getName().startsWith('_')) return;
  const maxRows = sheet.getMaxRows();
  const maxCols = sheet.getMaxColumns();
  if (maxRows === 0 || maxCols === 0) return;
  sheet.getRange(1, 1, maxRows, maxCols)
      .setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
  const lastRow = sheet.getLastRow();
  const lastCol = sheet.getLastColumn();
  if (lastRow > 0 && lastCol > 0) {
    const dataRange = sheet.getRange(1, 1, lastRow, lastCol);
    const values = dataRange.getValues();
    let changed = false;
    for (let r = 0; r < values.length; r++) {
      for (let c = 0; c < values[r].length; c++) {
        if (typeof values[r][c] === 'string' && /\r?\n/.test(values[r][c])) {
          values[r][c] = values[r][c].replace(/\r?\n/g, ' | ');
          changed = true;
        }
      }
    }
    if (changed) dataRange.setValues(values);
  }
  sheet.setRowHeights(1, maxRows, 21);
}


function onEditHandler(e) {
  if (e && e.range) {
    resetSheetRowHeights_(e.range.getSheet());
  } else {
    resetAllRowHeights();
  }
}


function onChangeHandler(e) {
  resetAllRowHeights();
}


function installRowHeightTriggers() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ScriptApp.getProjectTriggers().forEach(t => {
    const fn = t.getHandlerFunction();
    if (fn === 'onChangeHandler' || fn === 'onEditHandler' || fn === 'resetAllRowHeights') {
      ScriptApp.deleteTrigger(t);
    }
  });
  ScriptApp.newTrigger('onChangeHandler').forSpreadsheet(ss).onChange().create();
  ScriptApp.newTrigger('onEditHandler').forSpreadsheet(ss).onEdit().create();
}
