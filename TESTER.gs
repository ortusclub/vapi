function checkTwilioProps() {
  const sp = PropertiesService.getScriptProperties();
  Logger.log('SID: ' + sp.getProperty('TWILIO_ACCOUNT_SID'));
  Logger.log('TOKEN: ' + sp.getProperty('TWILIO_AUTH_TOKEN'));
  Logger.log('FROM: ' + sp.getProperty('TWILIO_FROM_NUMBER'));
}




function updateTwilioAuthToken() {
  PropertiesService.getScriptProperties().setProperty('TWILIO_AUTH_TOKEN', 'e9fef1adde164b947de269116f2a5957');
  Logger.log('Done');
}
