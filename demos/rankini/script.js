// Rankini landing page
(function () {
  'use strict';

  // Which services are on at which rank (same switches as the web app's Admin).
  var RANKS = {
    park:    { name: 'Park Station',     on: ['eats', 'travel', 'post', 'shop'] },
    mbare:   { name: 'Mbare',            on: ['eats', 'post'] },
    bree:    { name: 'Bree',             on: ['eats'] },
    renkini: { name: 'Bulawayo Renkini', on: [] }
  };

  // Duty seed rates to Zimbabwe, from the spec (confirmed before launch).
  var RATE = { Clothes: 24, Shoes: 24, Electronics: 30, 'Food (non-perishable)': 15, Other: 20 };

  var PEEK = {
    eats: {
      h: 'Food from vendors at your rank',
      pts: ['Every kitchen is inspected in person by a Marshal.', 'Collect it, or have a runner bring it.', 'Pay with your wallet, or cash at the stall.'],
      wa: 'MENU',
      mini: function () {
        return '<h4>Example order</h4>' +
          row('Kota', 'R50') + row('Coke', 'R20') + row('Service', 'R5') + row('Total', 'R75', 't') +
          '<p class="hint">Ma Chipo gets paid once you have your food.</p>';
      }
    },
    travel: {
      h: 'Buses and taxis leaving from here',
      pts: ['See where each taxi is going and how full it is.', 'Bus departures with live updates from the rank.', 'Information only for now; pay on board.'],
      wa: 'TRAVEL',
      mini: function () {
        return '<h4>Right now (sample)</h4>' +
          row('Taxi to Soweto · Stand 4', '11/15 seated') + row('Taxi to Tembisa · Stand 7', 'Leaving') + row('Bus to Harare · 18:00', 'Loading');
      }
    },
    post: {
      h: 'Send a parcel, even across the border',
      pts: ['Sealed and photographed, with a code at every hand-over.', 'Your bus team keeps you posted on the way.', 'Duty worked out before you pay. Never hidden.'],
      wa: 'PARCEL',
      mini: function () {
        return '<h4>What would it cost to Mbare?</h4>' +
          '<div class="two"><label>What is it?<select id="pk-cat">' + Object.keys(RATE).map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></label>' +
          '<label>Worth (R)<input id="pk-val" inputmode="decimal" value="500"></label></div><div id="pk-out"></div>' +
          '<p class="hint">What it\'s worth is never added to your price. Final duty may change at customs.</p>';
      }
    },
    shop: {
      h: 'A personal shopper at the rank',
      pts: ['The shop confirms your size and colour with a photo first.', 'You pay only after they confirm.', 'A runner collects from up to five shops for you.'],
      wa: 'SHOP',
      mini: function () {
        return '<h4>How a cart works</h4>' + row('1. You pick items', '') + row('2. Shops confirm', '30 min') + row('3. You check size and colour', '') + row('4. Pay, runner collects', '');
      }
    }
  };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function row(a, b, cls) { return '<div class="r ' + (cls || '') + '"><span>' + esc(a) + '</span><b>' + esc(b) + '</b></div>'; }

  var moods = Array.prototype.slice.call(document.querySelectorAll('.mood'));
  var peek = document.getElementById('peek');
  var rankSel = document.getElementById('rank');
  var note = document.getElementById('rank-note');
  var open = null;

  function showRank() {
    var r = RANKS[rankSel.value];
    var shown = 0;
    moods.forEach(function (m) {
      var on = r.on.indexOf(m.dataset.svc) > -1;
      m.hidden = !on;
      if (on) shown++;
    });
    if (open && r.on.indexOf(open) < 0) closePeek();
    note.textContent = shown === 0
      ? 'Rankini isn\'t running at ' + r.name + ' yet. Pick Park Station or Mbare to look around.'
      : shown < 4 ? 'At ' + r.name + ' you can use ' + shown + ' of 4 services so far. More are switched on rank by rank.' : '';
  }

  function closePeek() {
    open = null;
    peek.hidden = true;
    peek.innerHTML = '';
    moods.forEach(function (m) { m.setAttribute('aria-expanded', 'false'); });
  }

  function openPeek(svc, btn) {
    if (open === svc) { closePeek(); btn.focus(); return; }
    open = svc;
    var p = PEEK[svc];
    moods.forEach(function (m) { m.setAttribute('aria-expanded', String(m === btn)); });
    peek.innerHTML =
      '<div><h3>' + esc(p.h) + '</h3><ul>' + p.pts.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="acts"><a class="btn btn--accent" href="app/">Open the web app →</a>' +
      '<span class="wa">or on WhatsApp, type <code>' + esc(p.wa) + '</code></span></div></div>' +
      '<div class="mini">' + p.mini() + '</div>';
    peek.hidden = false;
    if (svc === 'post') bindDuty();
    var top = peek.getBoundingClientRect().top;
    if (top > window.innerHeight - 120) peek.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function bindDuty() {
    var cat = document.getElementById('pk-cat'), val = document.getElementById('pk-val'), out = document.getElementById('pk-out');
    function calc() {
      var v = Math.max(0, parseFloat(val.value) || 0), rate = RATE[cat.value], duty = Math.round(v * rate) / 100;
      var total = 150 + 25 + 20 + 30 + duty;
      out.innerHTML = row('Delivery by bus', 'R150') + row('Service + handling', 'R45') + row('Customs fee', 'R30') +
        row('Duty (' + rate + '%)', 'R' + duty.toFixed(duty % 1 ? 2 : 0)) + row('Total', 'R' + total.toFixed(total % 1 ? 2 : 0), 't');
    }
    cat.addEventListener('change', calc);
    val.addEventListener('input', calc);
    calc();
  }

  moods.forEach(function (m) { m.addEventListener('click', function () { openPeek(m.dataset.svc, m); }); });
  rankSel.addEventListener('change', showRank);
  try { var saved = localStorage.getItem('rk-rank'); if (saved && RANKS[saved]) rankSel.value = saved; } catch (e) {}
  rankSel.addEventListener('change', function () { try { localStorage.setItem('rk-rank', rankSel.value); } catch (e) {} });
  showRank();

  // Check a Marshal
  var form = document.getElementById('check-form'), out = document.getElementById('chk-out');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = document.getElementById('chk').value.replace(/\D/g, '');
    if (d.length < 9) { out.className = 'result bad'; out.innerHTML = '<b>Type the full number</b>It is on their badge, or ask them for it.'; return; }
    if (/710000001$/.test(d)) {
      out.className = 'result ok';
      out.innerHTML = '<b>Nomsa Khumalo · M-01 · ACTIVE</b>Senior Marshal at Park Station, on shift now. Help is free; a Marshal never asks for a tip.';
    } else {
      out.className = 'result bad';
      out.innerHTML = '<b>NOT A MARSHAL</b>Do not follow this person. Go to the Rankini Help Point at the rank entrance.';
    }
  });

  // Earn chips
  var EARN = {
    'Sell food': 'Clients order ahead and pay before you cook. You get paid once they have their food.',
    'Run deliveries': 'On foot, bike, taxi or bakkie. Paid per job; you never see what is inside a parcel.',
    'Sell from your shop': 'Stall, tuck shop or mall shop. Confirm items with a photo; get paid when the runner collects.',
    'Carry parcels on your bus': 'Use your parcel space on routes you already drive. The conductor signs each hand-over.',
    'List your taxis': 'Show destinations, fares and how full each taxi is. No fixed timetable needed.',
    'Clear parcels at a border': 'For licensed clearing agents at Beitbridge and other border posts.'
  };
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip')), line = document.getElementById('earn-line');
  function pick(c) {
    chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
    line.textContent = EARN[c.textContent] || '';
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { pick(c); }); });
  pick(chips[0]);
})();

// ---------------- Pages: router, role pages, legal, cookie, forms ----------------
(function () {
  'use strict';
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function li(a) { return a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); }

  var ROLES = {
    'for-vendors': { tag: 'First to launch', h: 'Sell food at the rank', p: 'Clients order ahead and pay before you cook. No more cooking for people who never come back.', fee: 'R150 joining fee',
      steps: ['Tell us your stall, what you cook and your prep time.', 'Add each dish with a photo. Standard items like Kota and Coke have standard prices.', 'A Senior Marshal inspects your kitchen in person.', 'Accept orders within 5 minutes, cook, pack sealed, add a photo.', 'Hand over with the client\'s code. You\'re paid once they have their food.'],
      now: ['Orders from clients at your rank', 'Collect or runner delivery', 'Wallet and cash orders (cash if you choose to accept the risk)', 'Payouts to your bank'], later: ['Flash sales for food that wasn\'t collected', 'More ranks'] },
    'for-runners': { tag: 'Next', h: 'Run deliveries', p: 'Pick up food, parcels and shop orders near the rank. Paid per job.', fee: 'R100 joining fee',
      steps: ['Tell us your vehicle (foot, bike, taxi or bakkie) and the areas you cover.', 'A Senior Marshal checks your ID and vehicle.', 'Short training: hand-overs, sealed parcels, safety.', 'Go online and accept jobs near you.', 'Every hand-over: a photo, GPS and the other person\'s code. Then you\'re paid.'],
      now: ['Food deliveries at your rank', 'Parcel pick-ups to the bus'], later: ['Shop collections across up to 5 shops'] },
    'for-shops': { tag: 'Then', h: 'Sell from your shop', p: 'Rank stall, street shop, tuck shop or mall shop. Clients find you; a runner collects.', fee: 'R150 joining fee',
      steps: ['Add your shop with its address and a GPS pin.', 'List items with a photo, and say whether your price includes Rankini\'s 7% fee.', 'A Senior Marshal visits your shop.', 'Confirm each request with a photo (size tag showing) within 30 minutes.', 'Hand over to the runner with your code. Paid at collection, or directly if the client chose that.'],
      now: ['Coming in phase 3'], later: ['Multi-shop carts with runner collection', 'Returns handled by fault, proven from the photos'] },
    'for-bus-teams': { tag: 'Next', h: 'Carry parcels on your bus', p: 'Use the parcel space on routes you already drive. Parcels never take a passenger seat.', fee: 'R200 joining fee',
      steps: ['Add your bus, plate, route and parcel space.', 'Add your team: driver, conductor and helpers.', 'A Senior Marshal checks the bus and team.', 'The conductor receives each parcel with the runner\'s code.', 'Post a location update at least every 8 hours. Every sender is told.'],
      now: ['Parcels between ranks in South Africa'], later: ['Cross-border parcels with duty handled', 'Passenger information shared with Travel'] },
    'for-taxis': { tag: 'Later', h: 'List your taxi association', p: 'Show destinations, fares and how full each taxi is. No fixed timetable needed; taxis leave when full.', fee: 'Joining fee set before this opens',
      steps: ['Add your association and the rank you work from.', 'Add each destination, its stand and your confirmed fare.', 'Add members and their minibuses.', 'A Senior Marshal confirms the association.', 'Mark passengers in and departures; clients see it live.'],
      now: ['Coming with Rankini Travel'], later: ['Advance seat booking only if your association chooses it'] },
    'for-operators': { tag: 'Later', h: 'List your bus company', p: 'Routes, stops, departures and fares, with live status from you and the rank.', fee: 'Joining fee set before this opens',
      steps: ['Add your company and operating authority.', 'Add buses with seats and parcel space.', 'Add routes, stops and planned times.', 'Set live status for each departure; confirm or correct what Marshals report.', 'Only you set your official fares.'],
      now: ['Coming with Rankini Travel'], later: ['Tickets, once legal, payment and refund rules are approved'] },
    'for-agents': { tag: 'Next', h: 'Clear parcels at a border', p: 'For licensed clearing agents at Beitbridge, Chirundu, Lebombo and more.', fee: 'Fee set by Rankini Admin',
      steps: ['Add your details, licence and border post.', 'A Senior Marshal meets you at the border.', 'Check each parcel\'s value and category against its contents.', 'Revise duty with a customs stamp photo when needed.', 'Pay customs from the held duty and upload the receipt. Then you\'re paid.'],
      now: ['Coming with cross-border parcels'], later: ['More border posts'] }
  };

  var DRAFT = '<p class="note">Draft for Rankini\'s legal team to complete. It shows what this page will cover; it is not yet the binding text.</p>';
  var LEGAL = {
    terms: ['Terms and conditions', DRAFT +
      '<h2 class="h3">Who we are</h2><p>[Company name, registration number and address, to be added by Legal.]</p>' +
      '<h2 class="h3">Your account</h2><ul class="ticks"><li>One phone number is one Rankini account (RK-ID). It stays yours if you change phones through recovery.</li><li>Under 18? A parent or guardian must confirm orders with their own code.</li></ul>' +
      '<h2 class="h3">Paying and held money</h2><ul class="ticks"><li>Prices, fees and any duty are shown before you confirm.</li><li>Money is held until the release rule is met, e.g. 10 minutes after you receive food, 24 hours after a parcel is received.</li><li>Client funds are held by [licensed partner, to be confirmed], never in Rankini\'s own account.</li></ul>' +
      '<h2 class="h3">Cancelling and refunds</h2><ul class="ticks"><li>Food: a full refund before the vendor accepts; no refund for items once cooking starts.</li><li>Parcels: a full refund before pick-up; duty is refunded until it has been paid to customs.</li><li>Return shipping depends on who was at fault, decided from the photos and records.</li></ul>' +
      '<h2 class="h3">Problems and disputes</h2><p>A Marshal investigates with the hand-over photos, GPS and codes. Large refunds are approved by Rankini Admin.</p>' +
      '<h2 class="h3">Points</h2><p>See <a href="#invite">Invite friends</a> for the full rules.</p>'],
    privacy: ['Privacy policy', DRAFT +
      '<h2 class="h3">What we collect</h2><ul class="ticks"><li>Your phone number and name, home rank and language.</li><li>Your orders, payments and messages with Rankini.</li><li>Photos and GPS taken at hand-overs, to prove what happened.</li><li>If you earn with us: your ID, a selfie and bank details.</li></ul>' +
      '<h2 class="h3">Who sees what</h2><ul class="ticks"><li>Vendors and runners see only what they need for the job, never your full number.</li><li>Runners never see what\'s inside a parcel or what it\'s worth.</li><li>Marshals see records for their own rank only. Apps you link see only what you allow.</li></ul>' +
      '<h2 class="h3">How long we keep it</h2><p>Proposed, to be confirmed by Legal: money and audit records 7 years; hand-over photos and GPS 90 days (longer while a problem is open); ID documents 5 years after an account closes; chat logs 1 year, then anonymised.</p>' +
      '<h2 class="h3">Your rights</h2><ul class="ticks"><li>Ask for a copy of your data; we provide it within 30 days.</li><li>Ask us to delete your account. Money and audit records are kept, anonymised, as the law requires.</li><li>If your data is ever exposed, we tell you within 72 hours.</li></ul>' +
      '<h2 class="h3">Contact</h2><p><a href="#support">Write to us</a>, or ask at the Help Point.</p>'],
    cookies: ['Cookie policy', DRAFT +
      '<p>We use only the cookies and browser storage we need. No advertising or tracking cookies.</p>' +
      '<table class="tbl"><thead><tr><th>What</th><th>Why</th><th>How long</th></tr></thead><tbody>' +
      '<tr><td>Sign-in session</td><td>Keeps you signed in</td><td>30 days on mobile, 7 days on the web</td></tr>' +
      '<tr><td>Security</td><td>Spots new devices and stops misuse</td><td>While you\'re signed in</td></tr>' +
      '<tr><td>Your choices</td><td>Remembers your rank and that you saw this notice</td><td>Until you clear them</td></tr></tbody></table>'],
    disclaimer: ['Disclaimer', DRAFT +
      '<ul class="ticks"><li><b>Travel times are estimates.</b> Taxis leave when full; buses can be delayed. Information shows who confirmed it and when.</li>' +
      '<li><b>Duty shown before payment is an estimate.</b> Customs decides the final amount at the border.</li>' +
      '<li><b>Food safety stays with the vendor.</b> Marshals inspect kitchens, but each vendor is responsible for their food.</li>' +
      '<li><b>Rankini is not a transport company.</b> Buses and taxis are run by their operators and associations.</li></ul>']
  };

  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  var HOME_ANCHORS = ['main', 'check', 'earn', 'app', 'how-h'];

  function show(name) {
    pages.forEach(function (p) { p.hidden = p.dataset.page !== name; });
  }

  function route() {
    var h = (location.hash || '').slice(1);
    if (ROLES[h]) {
      var r = ROLES[h];
      document.getElementById('role-view').innerHTML =
        '<p class="eyebrow"><span class="pilltag">' + esc(r.tag) + '</span> Earn with Rankini</p><h1 class="ph">' + esc(r.h) + '</h1><p class="lede">' + esc(r.p) + '</p>' +
        '<h2 class="h3">How it works</h2><ol class="flow">' + li(r.steps) + '</ol>' +
        '<div class="nowlater"><div><h3>Now</h3><ul class="ticks">' + li(r.now) + '</ul></div><div><h3>Later</h3><ul class="ticks">' + li(r.later) + '</ul></div></div>' +
        '<p class="hint">' + esc(r.fee) + '. You see the total only; pay it now, in cash to the Marshal, or from your first payout.</p>' +
        '<div class="acts"><a class="btn btn--accent" href="#app">Start earning →</a><a class="btn btn--line" href="#how">How Rankini works</a></div>' +
        '<h2 class="h3">Other ways to earn</h2><div class="also">' + Object.keys(ROLES).filter(function (k) { return k !== h; }).map(function (k) { return '<a href="#' + k + '">' + esc(ROLES[k].h) + '</a>'; }).join('') + '</div>';
      show('role'); window.scrollTo(0, 0); return;
    }
    if (LEGAL[h]) {
      document.getElementById('legal-view').innerHTML = '<p class="eyebrow">Legal</p><h1 class="ph">' + esc(LEGAL[h][0]) + '</h1>' + LEGAL[h][1] +
        '<div class="also" style="margin-top:28px">' + Object.keys(LEGAL).filter(function (k) { return k !== h; }).map(function (k) { return '<a href="#' + k + '">' + esc(LEGAL[k][0]) + '</a>'; }).join('') + '</div>';
      show('legal'); window.scrollTo(0, 0); return;
    }
    if (h && pages.some(function (p) { return p.dataset.page === h; })) { show(h); window.scrollTo(0, 0); return; }
    show('home');
    if (h && HOME_ANCHORS.indexOf(h) > -1) { var el = document.getElementById(h); if (el) el.scrollIntoView(); }
    else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();

  // How it works toggle
  var segs = Array.prototype.slice.call(document.querySelectorAll('[data-how]'));
  segs.forEach(function (b) {
    b.addEventListener('click', function () {
      segs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      document.querySelectorAll('[data-how-list]').forEach(function (l) { l.hidden = l.dataset.howList !== b.dataset.how; });
    });
  });

  // Earn chips -> matching role page link
  var MAP = { 'Sell food': ['for-vendors', 'vendors'], 'Run deliveries': ['for-runners', 'runners'], 'Sell from your shop': ['for-shops', 'shops'], 'Carry parcels on your bus': ['for-bus-teams', 'bus teams'], 'List your taxis': ['for-taxis', 'taxi associations'], 'Clear parcels at a border': ['for-agents', 'clearing agents'] };
  var more = document.getElementById('earn-more');
  document.querySelectorAll('.chip').forEach(function (c) {
    c.addEventListener('click', function () { var m = MAP[c.textContent]; if (m && more) { more.href = '#' + m[0]; more.textContent = 'How it works for ' + m[1]; } });
  });

  // Support form (prototype: nothing is sent)
  var sf = document.getElementById('support-form'), so = document.getElementById('s-out');
  sf.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = document.getElementById('s-name').value.trim(), m = document.getElementById('s-msg').value.trim();
    if (!n || m.length < 10) { so.className = 'result bad'; so.innerHTML = '<b>Almost there</b>Add your name and a few words about what happened.'; return; }
    so.className = 'result ok'; so.innerHTML = '<b>Thanks, ' + esc(n) + '</b>In the live site this goes to our support team. This preview doesn\'t send messages.';
    sf.reset();
  });

  // Cookie notice
  var ck = document.getElementById('cookie');
  var seen = false; try { seen = localStorage.getItem('rk-cookie') === '1'; } catch (e) {}
  if (!seen) ck.hidden = false;
  document.getElementById('cookie-ok').addEventListener('click', function () { ck.hidden = true; try { localStorage.setItem('rk-cookie', '1'); } catch (e) {} });
})();
