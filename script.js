(() => {
  'use strict';

  // Journey stages: current capability fields cite only what I verified publicly; the rest are hypotheses/proposals.
  const stages = [
    ['Discovery', 'Find a trusted option', 'Search, ads, referral', 'Unclear service quality', 'Brand, app, web', 'Trust cues', 'Install-to-search'],
    ['Route search', 'See options for my route', 'Timing, price, route', 'Too many similar results', 'Search and filters', 'Clear differentiation', 'Search-to-select'],
    ['Bus comparison', 'Choose the right bus', 'Bus type, amenities, boarding point', 'Boarding point far from me', 'Bus types, amenities', 'Show boarding convenience early', 'Select-to-seat'],
    ['Booking', 'Pay with confidence', 'Seat, fare, refund terms', 'Payment or policy doubt', 'Digital payment, refund policy', 'Policy clarity', 'Booking completion'],
    ['Pre-trip preparation', 'Know what to do before the day', 'Boarding point, time, ticket', 'Details scattered', 'Booking details, messages', 'Pre-trip readiness card', 'Boarding-info views'],
    ['Travel to boarding point', 'Leave at the right time', 'Bus ETA, my travel time', 'Leaving too early or too late', 'Live tracking link', 'Leave-by suggestion', 'On-time arrival at point'],
    ['Boarding', 'Find the bus and board', 'Exact spot, bus number, status', 'Cannot find point or bus; delay unclear', 'Tracking, boarding info, support', 'Boarding countdown, guidance, one-tap support', 'Boarding contacts per trip'],
    ['Journey', 'Relax and stay informed', 'Progress, next stop', 'Family asking where I am', 'Live tracking, notifications', 'Journey progress', 'Tracking opens per trip'],
    ['Arrival', 'Get off and onward', 'Drop point, arrival time', 'Unsure of drop details', 'Drop points, cab service in select cities', 'Arrival prompt', 'Arrival-info views'],
    ['Post-trip', 'Give feedback, rebook', 'Rating, refunds', 'Issues not closed', 'Support, ratings', 'Context-aware feedback', 'Repeat booking'],
  ];
  const labels = ['Goal', 'Information needed', 'Pain point (hypothesis)', 'Current capability (public)', 'Opportunity (proposed)', 'Metric'];

  const stageBar = document.querySelector('.stages');
  const stageCard = document.getElementById('stagecard');
  function showStage(i) {
    stageBar.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', j === i));
    const s = stages[i];
    stageCard.innerHTML = '<h3>' + s[0] + '</h3><dl>' + labels.map((l, k) => '<dt>' + l + '</dt><dd>' + s[k + 1] + '</dd>').join('') + '</dl>';
  }
  stages.forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = (i + 1) + '. ' + s[0]; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => showStage(i));
    stageBar.appendChild(b);
  });
  showStage(6);

  // Concept screens (all conceptual; data is invented for illustration)
  const screens = [
    ['Booked', '<h4>Delhi → Rishikesh</h4><small>Illustrative trip · Sat 21:30</small><div class="box"><small>Boarding point</small><br><b>Metro pillar gate, sample point</b></div><div class="box"><small>Next step</small><br>Leave-by reminder will appear closer to departure</div><span class="cta">View boarding details</span>'],
    ['Countdown', '<small>Boarding in</small><div class="big">2h 15m</div><div class="box">Leave by <b>19:45</b><br><small>~35 min travel from you (illustrative)</small></div><span class="cta">Set reminder</span>'],
    ['Guidance', '<h4>Where to board</h4><div class="box">Landmark: <b>Opposite the fuel station</b><br><small>Illustrative cue</small></div><div class="box">Bus: <b>Plate ends 4821</b></div><span class="cta">Navigate</span><span class="cta sec">Call support</span>'],
    ['Live status', '<h4>Bus status</h4><div class="box"><b style="color:var(--ok)">On time</b><br><small>Arrives at your point in 18 min</small></div><div class="bar"><i style="width:70%"></i></div><span class="cta">Open live map</span>'],
    ['Delay', '<h4 class="late">Running 25 min late</h4><div class="box">New arrival at your point: <b>22:05</b><br><small>Reason shown only if confirmed by ops</small></div><span class="cta">Update my plan</span><span class="cta sec">Get help</span><small>Refund eligibility: show per current policy.</small>'],
    ['Journey', '<h4>On the way</h4><div class="bar"><i style="width:45%"></i></div><div class="box">Next stop: <b>Roorkee</b><br><small>Arrival est. 04:10 (illustrative)</small></div><span class="cta sec">Share trip</span>'],
    ['Support', '<h4>Need help?</h4><div class="box">We already know: your trip, point and bus status.</div><span class="cta">Chat with agent</span><span class="cta sec">Call</span><small>Context carried so you don’t repeat yourself.</small>'],
  ];
  const tabs = document.querySelector('.tabs'), scr = document.getElementById('screen');
  function showScreen(i) {
    tabs.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', j === i));
    scr.className = 'ui'; scr.innerHTML = screens[i][1];
  }
  screens.forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = (i + 1) + '. ' + s[0]; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => showScreen(i)); tabs.appendChild(b);
  });
  showScreen(0);

  // Metric tree
  const metrics = {
    'North Star: boarding-related contacts per 1,000 trips': 'Primary. Baseline unknown externally.',
    'Boarding info engagement': 'Share of upcoming trips with boarding details viewed.',
    'Successful boarding rate': 'Boarded ÷ booked, excluding cancellations.',
    'Support resolution time': 'Operational; time to resolve boarding contacts.',
    'Guardrail: notification opt-out': 'Must not rise materially.',
    'Guardrail: no-show / cancellation': 'Must not worsen.',
    'Guardrail: CSAT': 'Must not fall.',
  };
  const tree = document.getElementById('tree'), note = document.getElementById('metricnote');
  Object.keys(metrics).forEach((k) => {
    const b = document.createElement('button'); b.textContent = k; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      tree.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      note.textContent = metrics[k];
    });
    tree.appendChild(b);
  });

  // RICE (illustrative inputs). Score = R*I*C/E
  const rice = [
    ['Boarding point guidance', 8, 2, 0.8, 3], ['Boarding countdown + leave-by', 8, 2, 0.7, 3],
    ['Delay actions with revised ETA', 5, 3, 0.7, 4], ['One-tap contextual support', 6, 2, 0.7, 3],
    ['Journey progress', 7, 1, 0.8, 2], ['AI delay explanations', 5, 1, 0.4, 5],
  ].map((r) => [...r, +(r[1] * r[2] * r[3] / r[4]).toFixed(2)]).sort((a, b) => b[5] - a[5]);
  const tbody = document.querySelector('#rice tbody');
  rice.forEach((r, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + Math.round(r[3] * 100) + '%</td><td>' + r[4] + '</td><td>' + r[5] + '</td><td>' + (i < 3 ? '<span class="mvp">MVP</span>' : 'Later') + '</td>';
    tbody.appendChild(tr);
  });

  // Reveal on scroll
  const els = document.querySelectorAll('main section');
  els.forEach((e) => e.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  } else els.forEach((e) => e.classList.add('in'));
})();
