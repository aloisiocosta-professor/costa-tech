(() => {
  'use strict';
  const id = 'G-YTLDQBTWZV';
  const key = 'costa-tech-metricas-v1';
  const notice = document.getElementById('metricas-aviso');
  const settings = document.getElementById('metricas-alterar');
  if (location.hostname !== 'aloisiocosta-professor.github.io' || !location.pathname.startsWith('/costa-tech/')) {
    document.getElementById('preview-metricas').hidden = false;
    return;
  }
  let preference = null;
  try { preference = localStorage.getItem(key); } catch {}
  let active = false;
  const analyticsOrigin = 'https://www.googletagmanager.com';
  function enableAnalytics() {
    window['ga-disable-' + id] = false;
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    const adsOff = { ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' };
    gtag('consent','default',{ ...adsOff, analytics_storage:'denied' });
    gtag('consent','update',{ ...adsOff, analytics_storage:'granted' });
    gtag('js',new Date());
    let referrer = '';
    try { if (document.referrer) referrer = new URL(document.referrer).origin; } catch {}
    gtag('config',id,{
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      page_location:location.origin + location.pathname,
      page_referrer:referrer,
      cookie_path:'/costa-tech/',
      cookie_domain:location.hostname,
      cookie_prefix:'costatech',
      cookie_flags:'SameSite=Lax;Secure'
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = analyticsOrigin + '/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function choose(value) {
    const stop = value === 'no' && active;
    preference = value;
    if (stop) {
      window['ga-disable-' + id] = true;
      for (const name of document.cookie.split(';').map(part => part.split('=')[0].trim())) {
        if (/^costatech_ga(?:_|$)/.test(name)) {
          document.cookie = name + '=; Max-Age=0; Path=/costa-tech/; Secure; SameSite=Lax';
          document.cookie = name + '=; Max-Age=0; Path=/costa-tech/; Domain=' +
            location.hostname + '; Secure; SameSite=Lax';
        }
      }
    }
    notice.hidden = true;
    let saved = false;
    try { localStorage.setItem(key,value); saved = true; } catch {}
    if (stop && saved) location.reload();
    if (value === 'yes') enableAnalytics();
    if (!stop) { const target = document.getElementById('principal'); target.setAttribute('tabindex','-1'); target.focus({preventScroll:true}); }
  }
  document.getElementById('metricas-aceitar').addEventListener('click',() => choose('yes'));
  document.getElementById('metricas-recusar').addEventListener('click',() => choose('no'));
  settings.hidden = false;
  settings.addEventListener('click',() => {
    notice.hidden = false;
    document.getElementById('metricas-recusar').focus();
  });
  if (preference === 'yes') enableAnalytics();
  else if (preference !== 'no') notice.hidden = false;
})();
