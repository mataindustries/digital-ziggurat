/*
 * GA4 for the public Ziggurat (G-QBSGMKSJLT). One loader for every public entrypoint.
 *
 * - Production only: loads solely on ziggurat.pages.dev. Pages preview URLs, the private
 *   Access-protected experience, localhost and any staging host send nothing.
 * - Owner exclusion: open any page once with ?zig_internal=1 to stop measurement on that
 *   browser (?zig_internal=0 re-enables it).
 * - Consent: Consent Mode v2. Advertising storage and signals are always denied. Analytics
 *   storage is denied by default in the EEA, UK and Switzerland, and Global Privacy Control
 *   turns measurement off entirely.
 * - Privacy: page_location is sent without query string or fragment, so no email address,
 *   token or campaign identifier in a URL reaches GA4. Events carry fixed labels only.
 * - Duplicates: automatic page views are off; window.zigTrack sends each page view once per
 *   path and each once-key event once per page load.
 */
(function () {
  var ID = 'G-QBSGMKSJLT';
  var PRODUCTION = 'ziggurat.pages.dev';
  var sent = {};
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.zigTrack = function () {};

  try {
    var flag = new URLSearchParams(location.search).get('zig_internal');
    if (flag === '1') localStorage.setItem('zig_internal', '1');
    if (flag === '0') localStorage.removeItem('zig_internal');
  } catch (e) { /* storage unavailable: measurement still follows the host rule */ }

  var internal = false;
  try { internal = localStorage.getItem('zig_internal') === '1'; } catch (e) {}
  if (location.hostname !== PRODUCTION || internal || navigator.globalPrivacyControl === true) return;

  var denied = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: [
    'AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT',
    'LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH'] }, denied));
  gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, denied));
  gtag('set', 'ads_data_redaction', true);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  var clean = function (path) { return location.origin + path.split(/[?#]/)[0]; };
  window.zigTrack = function (name, params, onceKey) {
    params = params || {};
    if (name === 'page_view') {
      var path = params.page_path || location.pathname;
      onceKey = 'page_view:' + path;
      params = { page_location: clean(path), page_title: params.page_title || document.title };
    }
    if (onceKey) {
      if (sent[onceKey]) return;
      sent[onceKey] = true;
    }
    gtag('event', name, params);
  };
  var first = function () { window.zigTrack('page_view'); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', first, { once: true });
  else first();

  // Declarative links: data-track="event_name" data-track-label="fixed label".
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('[data-track]');
    if (!el) return;
    var p = { link_label: el.getAttribute('data-track-label') || '' };
    if (el.getAttribute('data-track-location')) p.link_location = el.getAttribute('data-track-location');
    window.zigTrack(el.getAttribute('data-track'), p);
  }, true);

  // Any mailto link is a commercial inquiry. Only the fixed subject category is sent.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || a.hasAttribute('data-track')) return;
    window.zigTrack('generate_lead', { method: 'email', page_path: location.pathname });
  }, true);
})();
