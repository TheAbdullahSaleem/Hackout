// HACKOUT portal settings.
//
// apiBase: the address of the HACKOUT API server (see portal/server/README.md).
// Leave it empty and the portal runs in DEMO MODE: sample data, saved only in
// this browser, so every page works before the real API keys exist.
// Once the server is running, set it, for example:
//   apiBase: 'https://hackout-api.example.com'
window.HACKOUT_CONFIG = {
  apiBase: '',

  rsvpUrl: 'https://forms.hackclub.com/hackout-rsvp',
  slackChannelUrl: 'https://hackclub.enterprise.slack.com/archives/C0CMYGR0AL9',
  hackatimeUrl: 'https://hackatime.hackclub.com',
  landingUrl: '../index.html',

  currency: { one: 'plate', many: 'plates' }
};
