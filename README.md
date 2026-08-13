# VAPI Automated Calling — Google Apps Script

Google Apps Script project that powers the VAPI automated calling + outreach
workflow driven from a Google Sheet. The project is made up of four script
files that live side-by-side in the same Apps Script project (they share a
global scope):

| File            | Purpose |
|-----------------|---------|
| `Code.gs`       | Main unified script — menu actions, batch calling, VAPI/Twilio integration, webhook (`doPost`), status logic, auto follow-up, multi-round campaigns, budget tracking, etc. |
| `Untitled.gs`   | `onOpen` menu setup (📞 VAPI menu) + `FIX_vapiPhoneProp` one-off property fix. |
| `Untitled_2.gs` | Row-height reset helpers + `onEdit`/`onChange` triggers that keep rows a uniform height. |
| `TESTER.gs`     | Twilio Script-Property check/update helpers (diagnostics). |

## Column resolution

The script resolves every sheet column **by header name**, not by fixed
column letter — see `HEADER_ALIASES` and `_resolveCol_` / `getHeaderMap_` in
`Code.gs`. This means unused source-export columns can be safely deleted or
reordered in the sheet without touching the code, as long as the columns the
script actually reads (by their header) remain present.
