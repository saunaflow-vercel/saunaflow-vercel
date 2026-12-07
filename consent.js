/* Cookie consent + Google tag (Google Ads) using Google Consent Mode (advanced).
   Cookies/identifiers are only enabled after the visitor accepts; the choice is
   remembered in localStorage and can be changed any time via sfOpenConsent()
   (the "Cookie Settings" footer link). */
(function () {
  var TAG_ID = "AW-18578084546", KEY = "sf_cookie_consent";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  var denied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };
  var granted = { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" };
  gtag("consent", "default", denied);
  gtag("set", "ads_data_redaction", true);
  if (read() === "granted") gtag("consent", "update", granted);

  /* Consent Mode (advanced): the tag loads on every visit so Google can detect it,
     but sets no cookies and reads no identifiers until consent is "granted". */
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + TAG_ID;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", TAG_ID);

  var banner = null;
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function clearGoogleCookies() {
    var host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^(_ga|_gcl|_gac|_gid)/.test(name)) return;
      ["", host, "." + host].forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  function hide() { if (banner) { banner.remove(); banner = null; } }

  function choose(value) {
    write(value);
    if (value === "granted") gtag("consent", "update", granted);
    else { gtag("consent", "update", denied); clearGoogleCookies(); }
    hide();
  }

  function show() {
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "cookie";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie consent");
    var p = document.createElement("p");
    p.innerHTML = 'We use cookies to measure our advertising and improve the site. You can accept or decline &mdash; see our <a href="privacy">Privacy Policy</a>.';
    var actions = document.createElement("div");
    actions.className = "cookie__actions";
    var no = document.createElement("button");
    no.type = "button"; no.className = "cookie__btn"; no.textContent = "Decline";
    no.addEventListener("click", function () { choose("denied"); });
    var yes = document.createElement("button");
    yes.type = "button"; yes.className = "cookie__btn cookie__btn--accept"; yes.textContent = "Accept";
    yes.addEventListener("click", function () { choose("granted"); });
    actions.appendChild(no); actions.appendChild(yes);
    banner.appendChild(p); banner.appendChild(actions);
    document.body.appendChild(banner);
  }

  window.sfOpenConsent = show;

  /* Google Ads conversion "Begin checkout" (Book button click), then go to Periode. */
  var CONVERSION = TAG_ID + "/izTfCIjWiccdEMKl3JpF";
  window.sfTrackBook = function (url) {
    var done = false;
    function go() { if (!done) { done = true; window.location.href = url; } }
    if (!(window.google_tag_manager && window.google_tag_manager[TAG_ID])) { go(); return; }
    gtag("event", "conversion", { send_to: CONVERSION, value: 1.0, currency: "GBP", event_callback: go });
    setTimeout(go, 500);
  };

  function init() {
    var saved = read();
    if (saved !== "granted" && saved !== "denied") show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
