// Tourism page only. Do not load Meta until the visitor opts in.
export function start(w, d, prefs) {
  const key = 'tourism-meta-v1';
  const panel = prefs.querySelector('div');
  const settings = prefs.querySelector('#tourism-settings');
  let active = false, viewed = false, started = false;
  const bookings = new Set();
  function track(event, name, custom = false) {
    if (!active) return;
    try {
      w.fbq(custom ? 'trackSingleCustom' : 'trackSingle', prefs.dataset.pixel, event,
        {content_category:'tourism', content_name:name});
    } catch { /* Analytics must never interrupt a submission. */ }
  }
  function consent(value) {
    panel.hidden = Boolean(value);
    settings.hidden = !panel.hidden;
    active = value === 'yes';
    if (!active) {
      if (viewed) w.fbq('consent','revoke');
      return;
    }
    if (!w.fbq) {
      const f = function (...args) {
        if (f.callMethod) f.callMethod.apply(f,args);
        else f.queue.push(args);
      };
      Object.assign(f,{push:f, loaded:true, version:'2.0', queue:[]});
      w.fbq = w._fbq = f;
      const script = d.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      d.head.appendChild(script);
    }
    w.fbq('consent','grant');
    if (viewed) return;
    viewed = true;
    w.fbq('set','autoConfig',false,prefs.dataset.pixel);
    w.fbq('init',prefs.dataset.pixel);
    track('PageView','Tourism');
    track('ViewContent','Tourism landing page');
  }
  prefs.hidden = false;
  settings.onclick = () => { panel.hidden = false; settings.hidden = true; };
  for (const button of prefs.querySelectorAll('[data-choice]')) {
    button.onclick = () => {
      const value = button.dataset.choice;
      try { w.localStorage.setItem(key,value); } catch {}
      consent(value);
    };
  }
  let saved;
  try { saved = w.localStorage.getItem(key); } catch {}
  consent(saved);
  w.addEventListener('storage',e => {
    if (e.key === key || e.key === null) consent(e.newValue);
  });
  function bookingStart() {
    if (!active || started) return;
    started = true;
    track('BookingStarted','Tourism booking interest',true);
  }
  d.addEventListener('click',e => {
    if (!e.isTrusted) return;
    const target = e.target.closest('a,button');
    if (!target) return;
    if (target.matches('.commercial-hero a[href="#booking"], #booking [aria-controls="call-panel"], #call-panel a')) bookingStart();
    if (target.matches('#booking [aria-controls="email-panel"][aria-pressed="false"]'))
      track('InquiryStarted','Tourism inquiry opened',true);
    // Exclude email drafts containing visitor data in the URL.
    if (target.matches('[data-analytics-content="tourism_email"]'))
      track('EmailClicked','Tourism email link',true);
  },true);
  d.addEventListener('tourism:sent',()=>track('Lead','Tourism inquiry'));
  w.addEventListener('message',e => {
    const frame = d.querySelector('#call-panel .calendly-inline-widget iframe');
    if (!active || !frame || e.origin !== 'https://calendly.com' || e.source !== frame.contentWindow) return;
    if (e.data?.event === 'calendly.date_and_time_selected') bookingStart();
    if (e.data?.event !== 'calendly.event_scheduled') return;
    const id = e.data.payload?.invitee?.uri || e.data.payload?.event?.uri;
    if (!id || bookings.has(id)) return;
    bookings.add(id);
    track('Schedule','Tourism discovery call');
  });
}
