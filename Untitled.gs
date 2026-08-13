// ============================================================
// MENU SETUP
// ============================================================


function onOpen() {
  createVapiMenu_();
}


function createVapiMenu_() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('📞 VAPI')
    .addItem('🔄 Refresh assistants', 'vapiRefreshAssistantDropdown')
    .addItem('📱 Refresh phone numbers', 'vapiRefreshPhoneNumberDropdown')
    .addSeparator()
    // === MAIN ACTIONS ===
    .addItem('🚀 Start calling now highlighted rows ', 'vapiStartBatchWithAutoSecondRound')
    .addItem('🛑 Stop batch...', 'vapiStopSpecificBatch')
    .addSeparator()
    // === REPORTS ===
    .addSubMenu(ui.createMenu('📊 Reports')
      .addItem('📈 Call status', 'vapiShowStatus')
      .addItem('📋 Callback summary', 'vapiShowCallbackSummary'))
    .addSeparator()

    // === SETTINGS ===
    .addSubMenu(ui.createMenu('⚙️ Settings')
      .addItem('✅ Check setup', 'vapiSetupCheck'))
      .addItem('💰 Daily Spend', 'vapiShowBudget')
    .addToUi();
}


function FIX_vapiPhoneProp(){
  var sp = PropertiesService.getScriptProperties();
  var cur = String(sp.getProperty('VAPI_PHONE_NUMBER_ID')||'');
  var CORRECT = 'cd1d63ea-52e6-428d-97eb-d885562bbb81';
  Logger.log('FIXLOG BEFORE pfx='+cur.slice(0,8)+' len='+cur.length);
  if (cur !== CORRECT){
    sp.setProperty('VAPI_PHONE_NUMBER_ID', CORRECT);
    Logger.log('FIXLOG UPDATED to cd1d63ea');
  } else {
    Logger.log('FIXLOG ALREADY_OK');
  }
  Logger.log('FIXLOG AFTER pfx='+String(sp.getProperty('VAPI_PHONE_NUMBER_ID')).slice(0,8));
}
