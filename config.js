// Salgado Budget Planner · connection to the shared database.
// 1. On GitHub, in the same place as index.html, click "Add file > Create new file" and name it config.js
// 2. Paste these lines and put in your own values (Supabase > Settings > API Keys). Use the PUBLISHABLE key, never the secret one.
// 3. Commit. From then on you only ever replace index.html; this file stays.
window.SALGADO_CONFIG = {
  url: 'https://fsvdtgzkzjngykdetwah.supabase.co',
  key: 'sb_publishable_iUePfwGqClXW6k2ETtIGdQ_kwaWio_F',
  // The logins Edge Function: the last part of its URL in Supabase > Edge Functions (e.g. .../functions/v1/smart-worker)
  adminFunction: 'smart-worker'
};
