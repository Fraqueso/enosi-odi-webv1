/*! Enosi Odi attribution capture v1.0.0 (2026-11-01)
 * Add once to every enosiodi.com page, before </body>:
 *   <script src="/assets/attribution.js" defer></script>
 *
 * What it does
 *  1. Reads UTMs, click ids, landing page and referrer from the current visit.
 *  2. First touch is written once and never overwritten. Last touch is rewritten on every visit
 *     that carries campaign data (utm_* or a click id). Internal page hops never overwrite anything.
 *  3. Stores both in first-party storage (localStorage + a backup cookie) for 90 days.
 *  4. Injects hidden inputs into every <form> on the page (and forms added later) using the exact
 *     field names the HQ inbound-webhook workflows map. See hub\form-webhooks.json.
 *  5. Appends last-touch UTMs, click ids and first-touch source/medium/campaign to checkout links.
 *
 * Form JS can also call window.EOAttr.fields() to get the same key/value object for a JSON POST.
 * Opt-out: set window.EO_ATTR_DISABLED = true before this script loads (e.g. consent denied).
 */
(function () {
  'use strict';
  if (window.EO_ATTR_DISABLED) return;

  var KEY = 'eo_attr_v1';
  var TTL_DAYS = 90;
  var TTL_MS = TTL_DAYS * 864e5;
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid'];
  var AD_ID_PARAMS = ['ad_id', 'utm_id', 'hsa_ad'];
  // Links that count as checkout links. Add data-eo-checkout to any other link to include it.
  var CHECKOUT_MATCH = /(checkout|order-form|orderform|\/order|leadconnectorhq\.com|msgsndr\.com|link\.enosiodi\.com|pay\.)/i;
  var OWN_HOST = /(^|\.)enosiodi\.com$/i;

  function now() { return Date.now(); }
  function qs() {
    var out = {};
    try { new URLSearchParams(location.search).forEach(function (v, k) { if (v) out[k.toLowerCase()] = v.slice(0, 500); }); } catch (e) {}
    return out;
  }
  function getCookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/[.$?*|{}()[\]\\/+^]/g, '\\$&') + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function setCookie(name, value, ms) {
    var exp = new Date(now() + ms).toUTCString();
    var domain = OWN_HOST.test(location.hostname) ? '; domain=.enosiodi.com' : '';
    document.cookie = name + '=' + encodeURIComponent(value) + '; expires=' + exp + '; path=/; SameSite=Lax' + domain + (location.protocol === 'https:' ? '; Secure' : '');
  }
  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    if (!raw) raw = getCookie(KEY);
    if (!raw) return null;
    try {
      var s = JSON.parse(raw);
      if (!s || !s.exp || s.exp < now()) return null;
      return s;
    } catch (e) { return null; }
  }
  function save(s) {
    s.exp = now() + TTL_MS;
    var raw = JSON.stringify(s);
    try { localStorage.setItem(KEY, raw); } catch (e) {}
    // Cookie backup holds the compact core only (4KB limit).
    try {
      var core = JSON.stringify({ exp: s.exp, first: s.first, last: s.last, ids: s.ids });
      if (core.length < 3800) setCookie(KEY, core, TTL_MS);
    } catch (e) {}
  }
  function refHost() {
    try { return document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; } catch (e) { return ''; }
  }
  function isInternalRef() { var h = refHost(); return !!h && (h === location.hostname.toLowerCase() || OWN_HOST.test(h)); }
  function pageUrl() { return location.origin + location.pathname + location.search; }

  // lead_source dropdown values (custom field options, exact text):
  // organic search, paid meta, paid google, youtube, x, marketplace, referral, partner, direct, other
  var PAID = /^(cpc|ppc|paid|paidsocial|paid-social|paid_social|display|retargeting|cpm|ads?)$/i;
  function leadSource(t) {
    var src = (t.utm_source || '').toLowerCase(), med = (t.utm_medium || '').toLowerCase(), ref = (t.referrer_host || '').toLowerCase();
    if (t.gclid || t.gbraid || t.wbraid || (/google/.test(src) && PAID.test(med))) return 'paid google';
    if (t.fbclid && PAID.test(med) || (/(facebook|instagram|meta|fb|ig)/.test(src) && PAID.test(med))) return 'paid meta';
    if (/(gohighlevel|highlevel|leadconnector|marketplace)/.test(src)) return 'marketplace';
    if (/youtube|youtu\.be/.test(src) || /youtube\.com|youtu\.be/.test(ref)) return 'youtube';
    if (/^(x|twitter)$/.test(src) || /(^|\.)(x\.com|twitter\.com|t\.co)$/.test(ref)) return 'x';
    if (/partner/.test(med) || /partner/.test(src)) return 'partner';
    if (/(referral|affiliate)/.test(med) || t.ref) return 'referral';
    if (/(google|bing|duckduckgo|yahoo|ecosia|brave|search)/.test(ref) || /organic|seo/.test(med)) return 'organic search';
    if (/facebook|instagram|linkedin|reddit|tiktok/.test(ref)) return 'other';
    if (!src && !ref) return 'direct';
    return 'other';
  }

  function touchFromVisit(q) {
    var t = { at: new Date().toISOString(), landing_page: pageUrl(), referrer: document.referrer || '', referrer_host: refHost() };
    UTM.forEach(function (k) { if (q[k]) t[k] = q[k]; });
    CLICK_IDS.forEach(function (k) { if (q[k]) t[k] = q[k]; });
    if (q.ref) t.ref = q.ref;
    return t;
  }
  function hasCampaignData(q) {
    return UTM.concat(CLICK_IDS).some(function (k) { return !!q[k]; });
  }

  var q = qs();
  var s = load() || { first: null, last: null, ids: {}, aff: {} };
  s.ids = s.ids || {}; s.aff = s.aff || {};
  var internalHop = isInternalRef() && !hasCampaignData(q);

  if (!s.first && !internalHop) {
    var ft = touchFromVisit(q);
    ft.lead_source = leadSource(ft);
    s.first = ft;
  }
  if (hasCampaignData(q) || (!s.last && !internalHop)) {
    s.last = touchFromVisit(q);
  }
  // Click ids: keep the most recent one seen for each network (they expire on the ad side anyway).
  CLICK_IDS.forEach(function (k) { if (q[k]) { s.ids[k] = q[k]; s.ids[k + '_at'] = now(); } });
  AD_ID_PARAMS.forEach(function (k) { if (q[k] && !s.ids.ad_id) s.ids.ad_id = q[k]; });
  if (q.fbclid) {
    // Meta click cookie format fb.1.<ms>.<fbclid>, same as the pixel writes.
    s.ids.fbc = 'fb.1.' + now() + '.' + q.fbclid;
  }
  if (q.ref || q.aff || q.affiliate_id) {
    s.aff.affiliate_id = s.aff.affiliate_id || q.aff || q.affiliate_id || q.ref;
    s.aff.referred_by = s.aff.referred_by || q.ref || q.aff || q.affiliate_id;
  }
  save(s);

  // Field map. Keys = HQ custom field keys = hidden input names = webhook body keys.
  function fields() {
    var f = s.first || {}, l = s.last || {}, out = {};
    UTM.forEach(function (k) { out['first_' + k] = f[k] || ''; out['last_' + k] = l[k] || ''; });
    out.first_landing_page = f.landing_page || '';
    out.first_referrer = f.referrer || '';
    out.first_touch_at = f.at || '';
    out.last_landing_page = l.landing_page || '';
    out.lead_source = f.lead_source || 'direct';
    out.gclid = s.ids.gclid || s.ids.gbraid || s.ids.wbraid || '';
    out.fbclid = s.ids.fbclid || '';
    out.ttclid = s.ids.ttclid || '';
    out.msclkid = s.ids.msclkid || '';
    out.ad_id = s.ids.ad_id || '';
    out.fbc = getCookie('_fbc') || s.ids.fbc || '';
    out.fbp = getCookie('_fbp') || '';
    out.referred_by = s.aff.referred_by || '';
    out.affiliate_id = s.aff.affiliate_id || '';
    out.page_url = pageUrl();
    return out;
  }

  function injectForm(form) {
    if (!form || form.getAttribute('data-eo-attr') === 'off') return;
    var f = fields();
    Object.keys(f).forEach(function (name) {
      var el = form.querySelector('input[name="' + name + '"]');
      if (!el) {
        el = document.createElement('input');
        el.type = 'hidden';
        el.name = name;
        el.setAttribute('data-eo-attr', '1');
        form.appendChild(el);
      }
      if (el.getAttribute('data-eo-attr') === '1' || !el.value) el.value = f[name];
    });
  }
  function injectAll() { Array.prototype.forEach.call(document.forms, injectForm); }

  function decorateLink(a) {
    var href = a.getAttribute('href');
    if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href)) return;
    if (!a.hasAttribute('data-eo-checkout') && !CHECKOUT_MATCH.test(href)) return;
    var u;
    try { u = new URL(href, location.href); } catch (e) { return; }
    var f = fields(), l = s.last || {};
    UTM.forEach(function (k) { var v = l[k] || (s.first || {})[k]; if (v && !u.searchParams.get(k)) u.searchParams.set(k, v); });
    ['gclid', 'fbclid', 'ttclid', 'msclkid', 'ad_id', 'affiliate_id'].forEach(function (k) { if (f[k] && !u.searchParams.get(k)) u.searchParams.set(k, f[k]); });
    ['first_utm_source', 'first_utm_medium', 'first_utm_campaign', 'lead_source'].forEach(function (k) { if (f[k] && !u.searchParams.get(k)) u.searchParams.set(k, f[k]); });
    a.setAttribute('href', u.toString());
  }
  function decorateAll() { Array.prototype.forEach.call(document.querySelectorAll('a[href]'), decorateLink); }

  function run() {
    injectAll();
    decorateAll();
    // Forms or links added later (modals, SPA sections).
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { injectAll(); decorateAll(); }, 150); })
        .observe(document.documentElement, { childList: true, subtree: true });
    }
    // Refresh values right before submit (fbp cookie may land after load).
    document.addEventListener('submit', function (e) { injectForm(e.target); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();

  window.EOAttr = {
    version: '1.0.0',
    fields: fields,
    state: function () { return JSON.parse(JSON.stringify(s)); },
    inject: injectForm,
    decorate: decorateAll,
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} setCookie(KEY, '', -1); }
  };
})();
