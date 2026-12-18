/* DIMIYA Tech — Services / Solutions mega menu (Figma "Header - Services/Solutions Mega Menu").
   Railway-style motion: one shared dropdown viewport; it fades/drops in on open, morphs its height
   between menus and slides the content in the direction you move (Services → Solutions = from right). */
(function () {
  'use strict';
  var nav = document.getElementById('nav'); if (!nav) return;
  var menu = nav.querySelector('.nav-menu'); if (!menu) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CH = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 1.75 6.75 5 3.5 8.25"/></svg>';
  var DOWN = '<svg class="mm-chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.75 5 6.25l2.5-2.5"/></svg>';
  var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var I = {
    settings: ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    shield: ic('<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6L12 3z"/>'),
    cpu: ic('<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx=".5"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>'),
    cloud: ic('<path d="M7.5 18.5h9a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.6 9.6 4.5 4.5 0 0 0 7.5 18.5z"/>'),
    users: ic('<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><path d="M16 5.6a3 3 0 0 1 0 5.8M18 14.8c1.6.6 2.7 2.2 3 4.7"/>')
  };
  var card = function (href, icon, t, d, wide) {
    return '<a href="' + href + '" class="mm-card' + (wide ? ' is-wide' : '') + '"><span class="mm-ic">' + I[icon] + '</span><span class="mm-txt"><b>' + t + '</b><span>' + d + '</span></span><span class="mm-go">' + CH + '</span></a>';
  };
  var advisor = function (txt, cta) {
    return '<div class="mm-adv"><div><b>Not sure where to start?</b><span>' + txt + '</span></div><a href="solution-advisor.html" class="button button-text"><div class="text-label">' + cta + '</div><svg aria-hidden="true" viewBox="0 0 10 10" class="arrow-icon"><path d="M1 5h8" class="arrow-icon-line"></path><path d="M3 1.5 6.5 5 3 8.5" class="arrow-icon-head"></path></svg></a></div>';
  };
  var link = function (t, href) { return '<a href="' + href + '" class="mm-link"><span>' + t + '</span>' + CH + '</a>'; };
  var PANELS = {
    services: (function () {
      // list + preview: one scannable column of services; hovering / focusing a row swaps the preview on the right
      // mini versions of the homepage service visuals, one per service (keyed by icon name)
      var VIS = {
        settings: '<div class="mmv2 mmv2-ms"><span class="mmv2-silk"></span><div class="mmv2-grp"><div class="mmv2-card"><span class="mmv2-task"><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3.5" width="10" height="7" rx="1"/><path d="M1.5 12.5h13"/></svg></i>Set up new laptop<em class="is-ok"><svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.2 4.2 7.3 8 2.8"/></svg></em></span><span class="mmv2-task"><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="8" cy="5.5" r="2.5"/><path d="M3.5 13.5c.6-2.4 2.4-3.6 4.5-3.6s3.9 1.2 4.5 3.6"/></svg></i>Grant system access<em class="is-ok"><svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.2 4.2 7.3 8 2.8"/></svg></em></span><span class="mmv2-task"><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5h7a2.5 2.5 0 0 0 .3-5A3.5 3.5 0 0 0 5 6.6a3 3 0 0 0-.5 5.9Z"/></svg></i>Deploy updates<em class="is-run"></em></span></div><span class="mmv2-chip"><b class="mmv2-dot"></b>All devices online</span></div></div>',
        shield: '<div class="mmv2 mmv2-3d mmv2-cy"><div class="mmv2-grp"><div class="mmv2-obj"><div class="services-cyber-object services-cyber-glass"><div class="services-cyber-shadow min-height-0"></div><div class="services-cyber-shield"><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-24.3px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-23.0px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-21.6px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-20.2px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-18.9px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-17.6px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-16.2px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-14.9px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-13.5px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-12.2px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-10.8px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-9.5px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-8.1px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-6.8px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-5.4px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-4.1px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-2.7px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-layer" style="transform:translateZ(-1.4px)" viewBox="0 0 200 230"><path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill-rule="evenodd"></path><path class="services-cyber-check" d="M60 112L89 141L150 78"></path></svg></div><div class="embed w-embed"><svg class="services-cyber-face" viewBox="0 0 200 230"><defs> <lineargradient id="gsF" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#EEF3FF" stop-opacity=".9"></stop><stop offset=".42" stop-color="#9DB4FF" stop-opacity=".74"></stop><stop offset="1" stop-color="#5568FF" stop-opacity=".78"></stop></lineargradient> <lineargradient id="gsE" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff"></stop><stop offset=".6" stop-color="#fff" stop-opacity=".35"></stop><stop offset="1" stop-color="#fff" stop-opacity=".8"></stop></lineargradient> <lineargradient id="gsSh" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"></stop><stop offset=".5" stop-color="#fff" stop-opacity=".75"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></lineargradient> <clippath id="gsC"><path clip-rule="evenodd" d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z"></path><path d="M50 112L89 151L160 78 L150 68L89 131L60 102Z"></path></clippath> <filter height="140%" id="gsB" width="140%" x="-20%" y="-20%"><fegaussianblur stdDeviation="2.5"></fegaussianblur></filter></defs> <path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill="url(#gsF)" fill-rule="evenodd"></path> <path d="M60 112L89 141L150 78" fill="none" stroke="url(#gsF)" stroke-linecap="round" stroke-linejoin="round" stroke-width="20"></path> <g clip-path="url(#gsC)"><rect class="services-cyber-shine" fill="url(#gsSh)" height="280" transform="rotate(18)" width="70" x="-120" y="-20"></rect></g> <path d="M100 8C126 22 156 28 182 28V104C182 160 146 196 100 220C54 196 18 160 18 104V28C44 28 74 22 100 8Z" fill="none" stroke="url(#gsE)" stroke-linejoin="round" stroke-width="1.6"></path> <path d="M100 36C119 46 140 51 158 52V104C158 145 133 173 100 192C67 173 42 145 42 104V52C60 51 81 46 100 36Z" fill="none" stroke="#fff" stroke-linejoin="round" stroke-opacity=".7" stroke-width="1.3"></path> <path d="M30 34C52 32 76 26 98 14" fill="none" filter="url(#gsB)" opacity=".85" stroke="#fff" stroke-linecap="round" stroke-width="3"></path> <path d="M68 108l20 20" filter="url(#gsB)" opacity=".8" stroke="#fff" stroke-linecap="round" stroke-width="3"></path> </svg></div></div></div></div><span class="mmv2-chip"><b class="mmv2-dot"></b>Protected 24/7</span></div></div>',
        cpu: '<div class="mmv2 mmv2-ai"><canvas class="mm-swirl" data-colors="#EF0091,#EF0091,#FF4FB8,#C03BFF,#FF7AC6"></canvas><div class="mmv2-grp"><span class="mmv2-bub"><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="8" cy="5.5" r="2.5"/><path d="M3.5 13.5c.6-2.4 2.4-3.6 4.5-3.6s3.9 1.2 4.5 3.6"/></svg></i>Summarise our service requests</span><span class="mmv2-bub is-ans"><i><svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5l1.4 4.1 4.1 1.4-4.1 1.4L8 12.5 6.6 8.4 2.5 7l4.1-1.4z"/></svg></i>Your summary is ready</span></div></div>',
        cloud: '<div class="mmv2 mmv2-3d mmv2-cl"><div class="mmv2-grp"><div class="mmv2-obj"><div class="services-cloud-stage"><div class="services-cloud-iso"><div class="services-cloud-glow min-height-0"></div><div data-l="2" class="services-cloud-layer services-cloud-layer-1 min-height-0"></div><div data-l="0" class="services-cloud-layer services-cloud-layer-2 min-height-0"></div><div data-l="1" class="services-cloud-layer services-cloud-layer-3 min-height-0"></div><div class="services-cloud-packet tag-i services-cloud-packet-1 min-height-0"></div><div class="services-cloud-packet tag-i services-cloud-packet-2 min-height-0"></div><div class="services-cloud-packet tag-i services-cloud-packet-3 min-height-0"></div></div></div></div><span class="mmv2-chip"><b class="mmv2-dot"></b>99.99% uptime</span></div></div>',
        users: '<div class="mmv2 mmv2-tr"><div class="mmv2-grp"><div class="mmv2-card"><span class="mmv2-head">Your team<em>+3 this month</em></span><span class="mmv2-mem"><i class="is-new">CA</i><span><b>Cloud Architect</b><small>Joined · day 10</small></span></span><span class="mmv2-mem"><i>SE</i><span><b>Security Engineer</b><small>Interviewing</small></span></span><span class="mmv2-mem"><i>DE</i><span><b>Data Engineer</b><small>Shortlisted</small></span></span></div><span class="mmv2-chip"><b class="mmv2-dot is-or"></b>Onboarded in 10 days</span></div></div>'
      };
      var S = [
        ['managed-services.html', 'settings', 'Managed Services', 'Proactive IT support and operations', 'Keep operations stable with proactive support that frees your team to focus on growth.', ['24/7 service desk, L1–L3', 'Cloud &amp; infrastructure management', 'Endpoint &amp; device management', 'Business application support']],
        ['cybersecurity.html', 'shield', 'Cybersecurity', 'Detection, compliance and resilience', 'Protect your systems and data with practical security measures built for modern risk.', ['24/7 threat detection &amp; response', 'Essential Eight, SOC 2 and ISO alignment', 'Vulnerability management', 'Incident response playbooks']],
        ['ai-services.html', 'cpu', 'AI Services', 'Secure enterprise AI and automation', 'Apply intelligence to workflows, automation and decision-making with practical delivery.', ['Microsoft Copilot roll-out', 'Custom AI agents', 'Data readiness for AI', 'Responsible AI governance']],
        ['cloud.html', 'cloud', 'DIMIYA Cloud', 'Private, hybrid and public cloud', 'Move infrastructure and applications to a scalable, secure cloud environment.', ['Private &amp; hybrid cloud platform', 'Migration in low-risk waves', 'Backup &amp; disaster recovery', '24/7 cloud operations']],
        ['technology-resourcing.html', 'users', 'Technology Resourcing', 'Specialists for your roadmap', 'Access the right talent and expertise when your roadmap needs extra momentum.', ['Contract &amp; permanent specialists', 'Team augmentation', 'Security, cloud, AI and data roles', 'Placement in about 10 days']]
      ];
      var CHK = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.2 4.2 7.3 8 2.8"/></svg>';
      var rows = S.map(function (x, i) { return '<a href="' + x[0] + '" class="mm-row' + (i ? '' : ' is-on') + '" data-k="' + i + '"><span class="mm-ic">' + I[x[1]] + '</span><span class="mm-row-txt"><b>' + x[2] + '</b><span>' + x[3] + '</span></span><span class="mm-go">' + CH + '</span></a>'; }).join('');
      var panes = S.map(function (x, i) { return '<div class="mm-pv' + (i ? '' : ' is-on') + '" data-k="' + i + '"' + (i ? ' aria-hidden="true"' : '') + '>' + (VIS[x[1]] ? '<div class="mm-pv-vis" aria-hidden="true">' + VIS[x[1]] + '</div>' : '') + '<span class="mm-eyebrow">' + x[2] + '</span><b>' + x[4] + '</b><ul>' + x[5].map(function (t) { return '<li>' + CHK + '<span>' + t + '</span></li>'; }).join('') + '</ul></div>'; }).join('');
      return '<div class="mm-svc"><div class="mm-svc-list"><span class="mm-eyebrow">Services</span>' + rows + '</div><i class="mm-div" aria-hidden="true"></i><div class="mm-svc-prev">' + panes + '</div></div>' +
        advisor('Answer a few questions to discover the DIMIYA services and solutions that fit your business needs.', 'Get My Recommendation');
    })(),
    solutions: '<div class="mm-sol"><div class="mm-feat"><span class="mm-eyebrow">Enterprise Applications &amp; Data</span><b>Connected enterprise systems for modern operations.</b><span>From CRM and ERP to data platforms, analytics and custom applications, we help teams build a unified digital foundation.</span>' +
      '<a href="enterprise-applications.html" class="button button-secondary"><div class="text-label">Explore Enterprise Applications &amp; Data</div></a><canvas class="mm-swirl mm-feat-swirl" aria-hidden="true" data-colors="#FF9A2E,#F44B86,#D945B5,#8463F5,#2F98FF"></canvas></div><i class="mm-div" aria-hidden="true"></i>' +
      '<div class="mm-cols"><div><span class="mm-eyebrow">CRM &amp; Customer Experience</span>' + link('Salesforce CRM', 'salesforce-crm.html') + link('Microsoft Dynamics 365 CRM', 'dynamics-365-crm.html') + '</div>' +
      '<div><span class="mm-eyebrow">ERP, Data &amp; Digital Platforms</span>' + link('Microsoft Dynamics 365 ERP', 'dynamics-365-erp.html') + link('Power BI &amp; Data Analytics', 'power-bi-data-analytics.html') + link('Digital Platforms &amp; Application Services', 'digital-platforms.html') + '</div></div></div>' +
      advisor('Answer a few quick questions and we’ll help identify the most relevant service or solution for your organisation.', 'Find the Right Path')
  };
  var ORDER = ['services', 'solutions'];

  // triggers replace the plain "Managed Services" link
  var old = menu.querySelector('a[href="managed-services.html"]');
  var cur = /(^|\/)(managed-services|ai-services|cloud|cybersecurity|technology-resourcing)\.html$/.test(location.pathname.replace(/\.html$/,'') + '.html');
  var curSol = /(^|\/)(enterprise-applications|salesforce-crm|dynamics-365-crm|dynamics-365-erp|power-bi-data-analytics|digital-platforms)\.html$/.test(location.pathname.replace(/\.html$/,'') + '.html');
  var mk = function (k, label) {
    var d = document.createElement('div'); d.className = 'nav-item';
    d.innerHTML = '<button type="button" class="nav-link mm-trigger' + ((k === 'services' && cur) || (k === 'solutions' && curSol) ? ' is-current' : '') + '" data-mm="' + k + '" aria-expanded="false" aria-controls="mmViewport">' + label + DOWN + '</button>';
    return d;
  };
  var t1 = mk('services', 'Services'), t2 = mk('solutions', 'Solutions');
  var anchor = old ? old.parentNode : menu.querySelector('.nav-item');
  menu.insertBefore(t1, anchor); menu.insertBefore(t2, anchor);
  if (old) old.parentNode.remove();
  var triggers = [].slice.call(menu.querySelectorAll('.mm-trigger'));

  var vp = document.createElement('div');
  vp.className = 'mm-viewport'; vp.id = 'mmViewport'; vp.setAttribute('aria-hidden', 'true');
  vp.innerHTML = '<div class="container mm-wrap"><div class="mm-frame">' + ORDER.map(function (k) { return '<div class="mm-panel" data-panel="' + k + '" role="region" aria-label="' + (k === 'services' ? 'Services' : 'Solutions') + '"><div class="mm-in">' + PANELS[k] + '</div></div>'; }).join('') + '</div></div>';
  nav.appendChild(vp);
  var frame = vp.querySelector('.mm-frame'), panels = {};
  [].slice.call(vp.querySelectorAll('.mm-panel')).forEach(function (p) { panels[p.getAttribute('data-panel')] = p; });

  /* Particle swirl (same motion as the AI card on the homepage), used in the AI preview and the Solutions feature.
     Runs only while the menu is open; it draws the swirls whose pane is showing. */
  var swirls = [].slice.call(vp.querySelectorAll('canvas.mm-swirl')).map(function (cv) {
    var cols = (cv.getAttribute('data-colors') || '#EF0091').split(','), P = [];
    for (var i = 0; i < 520; i++) P.push({ a: Math.random() * 6.283, sp: .08 + .12 * Math.random(), r: Math.random() - .5, z: Math.random(), c: cols[Math.random() * cols.length | 0], s: .6 + 1.6 * Math.random() });
    return { cv: cv, ctx: cv.getContext('2d'), P: P };
  });
  var swirlRaf = 0;
  var drawSwirl = function (o, t) {
    var cv = o.cv, w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    var d = Math.min(window.devicePixelRatio || 1, 2); if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    var c = o.ctx; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
    var cx = .5 * w, cy = .5 * h, rx = .46 * w, ry = .32 * h, rot = -.42;
    for (var i = 0; i < o.P.length; i++) {
      var g = o.P[i]; if (!RM) g.a += .016 * g.sp;
      var a = g.a, m = 1 + .55 * g.r + .12 * Math.sin(3 * a + .6 * t), x = Math.cos(a) * rx * m, y = Math.sin(a) * ry * m * (.85 + .25 * Math.sin(2 * a + .4 * t));
      var X = cx + x * Math.cos(rot) - y * Math.sin(rot), Y = cy + x * Math.sin(rot) + y * Math.cos(rot), k = .45 + .55 * (.5 + .5 * Math.sin(a));
      c.globalAlpha = .25 + .6 * k * (.4 + .6 * g.z); c.fillStyle = g.c; c.beginPath(); c.arc(X, Y, g.s * (.6 + .7 * k), 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;
  };
  var swirlLoop = function (now) {
    swirlRaf = 0; if (!vp.classList.contains('is-open')) return;
    swirls.forEach(function (o) { var panel = o.cv.closest('.mm-panel'), pane = o.cv.closest('.mm-pv'); if (panel && panel.classList.contains('is-in') && (!pane || pane.classList.contains('is-on'))) drawSwirl(o, now / 1000); });
    if (!RM) swirlRaf = requestAnimationFrame(swirlLoop);
  };
  var startSwirl = function () { if (!swirlRaf) swirlRaf = requestAnimationFrame(swirlLoop); };

  // Services: hovering or focusing a row shows its preview
  (function () {
    var box = panels.services; if (!box) return;
    var rows = [].slice.call(box.querySelectorAll('.mm-row')), panes = [].slice.call(box.querySelectorAll('.mm-pv'));
    var pick = function (k) {
      rows.forEach(function (r) { r.classList.toggle('is-on', r.getAttribute('data-k') === k); });
      panes.forEach(function (p) { var on = p.getAttribute('data-k') === k; p.classList.toggle('is-on', on); if (on) p.removeAttribute('aria-hidden'); else p.setAttribute('aria-hidden', 'true'); }); if (RM) startSwirl();
    };
    rows.forEach(function (r) { var k = r.getAttribute('data-k'); r.addEventListener('mouseenter', function () { pick(k); }); r.addEventListener('focus', function () { pick(k); }); });
  })();
  var open = null, closeT = null;
  var setH = function (k) { frame.style.height = panels[k].querySelector('.mm-in').offsetHeight + 'px'; };
  var show = function (k) {
    clearTimeout(closeT);
    if (open === k) return;
    var prev = open; open = k;
    triggers.forEach(function (t) { var on = t.getAttribute('data-mm') === k; t.classList.toggle('is-open', on); t.setAttribute('aria-expanded', on); });
    Object.keys(panels).forEach(function (n) { panels[n].classList.remove('is-in', 'is-out', 'from-l', 'from-r', 'to-l', 'to-r'); });
    var dir = prev ? (ORDER.indexOf(k) > ORDER.indexOf(prev) ? 'r' : 'l') : null;
    if (prev && !RM) { panels[prev].classList.add('is-out', dir === 'r' ? 'to-l' : 'to-r'); }
    var p = panels[k]; p.classList.add('is-in'); if (dir && !RM) { p.classList.add(dir === 'r' ? 'from-r' : 'from-l'); void p.offsetWidth; p.classList.remove('from-r', 'from-l'); }
    if (!prev) { frame.classList.add('no-h'); setH(k); void frame.offsetWidth; frame.classList.remove('no-h'); } else setH(k);
    vp.classList.add('is-open'); vp.setAttribute('aria-hidden', 'false'); nav.classList.add('mm-active'); startSwirl();
  };
  var hide = function () {
    open = null; vp.classList.remove('is-open'); vp.setAttribute('aria-hidden', 'true'); nav.classList.remove('mm-active');
    triggers.forEach(function (t) { t.classList.remove('is-open'); t.setAttribute('aria-expanded', 'false'); });
    menu.dispatchEvent(new CustomEvent('mm:close'));
  };
  var later = function () { clearTimeout(closeT); closeT = setTimeout(hide, 160); };

  var fine = window.matchMedia && matchMedia('(hover: hover)').matches;
  triggers.forEach(function (t) {
    var k = t.getAttribute('data-mm');
    if (fine) t.addEventListener('mouseenter', function () { show(k); });
    t.addEventListener('click', function () { if (open === k) hide(); else show(k); });
    t.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); show(k); var f = panels[k].querySelector('a'); if (f) f.focus(); } });
  });
  // other nav links close it on hover
  [].slice.call(menu.querySelectorAll('.nav-link:not(.mm-trigger)')).forEach(function (l) { l.addEventListener('mouseenter', later); });
  if (fine) { menu.addEventListener('mouseleave', later); vp.addEventListener('mouseenter', function () { clearTimeout(closeT); }); vp.addEventListener('mouseleave', later); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) { var t = menu.querySelector('.mm-trigger.is-open'); hide(); if (t) t.focus(); } });
  document.addEventListener('click', function (e) { if (open && !vp.contains(e.target) && !menu.contains(e.target)) hide(); });
  vp.addEventListener('focusout', function (e) { if (open && !vp.contains(e.relatedTarget) && !menu.contains(e.relatedTarget)) hide(); });
  // where am I: mark the current page in the mega menu, the top menu and the mobile menu
  (function () {
    var file = ((location.pathname.split('/').pop() || 'index').replace(/\.html$/,'') + '.html').toLowerCase();
    var mark = function (el) { el.classList.add('is-current'); el.setAttribute('aria-current', 'page'); };
    [].slice.call(vp.querySelectorAll('.mm-card, .mm-link, .mm-row')).forEach(function (a) { if ((a.getAttribute('href') || '').toLowerCase() === file) mark(a); });
    var top = { 'client-story.html': 'client-success.html', 'blog-post.html': 'blog.html', 'blog-ai.html': 'blog.html', 'blog-cloud-data.html': 'blog.html', 'blog-cybersecurity.html': 'blog.html', 'blog-managed-services.html': 'blog.html' };
    var target = top[file] || file;
    [].slice.call(menu.querySelectorAll('a.nav-link')).forEach(function (a) { if ((a.getAttribute('href') || '').toLowerCase() === target) mark(a); });
    var mob = document.getElementById('mmenu');
    if (mob) [].slice.call(mob.querySelectorAll('.nav-mobile-link')).forEach(function (a) {
      var h = (a.getAttribute('href') || '').toLowerCase();
      if (h === target || (curSol && h === 'enterprise-applications.html')) mark(a);
    });
  })();
  window.addEventListener('resize', function () { if (open) setH(open); });
  window.addEventListener('scroll', function () { if (open && !fine) hide(); }, { passive: true });

  /* ---------- Mobile mega menu (≤991px, 15 Dec comment) ----------
     Stripe / Attio pattern: a full-height sheet. Level 1 = Services › and Solutions › plus the plain links;
     tapping a group slides in its own level (back button on top) with the same content as the desktop mega menu
     (service rows with icon + one line, Solutions feature + grouped links, Solution Advisor). The primary CTA is
     pinned to the bottom. Built from the desktop panels, so the two never drift apart. */
  (function () {
    var mob = document.getElementById('mmenu'), burger = document.getElementById('burger'); if (!mob || !burger) return;
    var box = mob.querySelector('.nav-mobile-container'); if (!box) return;
    var file = ((location.pathname.split('/').pop() || 'index').replace(/\.html$/,'') + '.html').toLowerCase();
    var BACK = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 1.75 3.25 5 6.5 8.25"/></svg>';
    var cur = function (h) { return (h || '').toLowerCase() === file ? ' is-current" aria-current="page' : ''; };
    var plain = [].slice.call(box.querySelectorAll('a.nav-mobile-link')).filter(function (a) {
      var h = a.getAttribute('href'); return h !== 'managed-services.html' && h !== 'enterprise-applications.html';
    });
    var cta = box.querySelector('.nav-mobile-button');
    var svcRows = [].slice.call(vp.querySelectorAll('.mm-svc .mm-row')).map(function (r) {
      return '<a href="' + r.getAttribute('href') + '" class="mmb-svc' + cur(r.getAttribute('href')) + '" data-k="' + r.getAttribute('data-k') + '"><span class="mmb-dot" aria-hidden="true"></span><span class="mmb-tx"><b>' + r.querySelector('b').innerHTML + '</b><span>' + r.querySelector('.mm-row-txt > span').innerHTML + '</span></span><span class="mmb-go">' + CH + '</span></a>';
    }).join('');
    var feat = vp.querySelector('.mm-feat'), featA = feat && feat.querySelector('a');
    var solFeat = feat ? '<a href="' + featA.getAttribute('href') + '" class="mmb-feat' + cur(featA.getAttribute('href')) + '"><span class="mmb-eyebrow">' + feat.querySelector('.mm-eyebrow').innerHTML + '</span><b>' + feat.querySelector('b').innerHTML + '</b><span class="mmb-feat-go">Explore' + CH + '</span></a>' : '';
    var solGroups = [].slice.call(vp.querySelectorAll('.mm-cols > div')).map(function (g) {
      return '<div class="mmb-grp"><span class="mmb-eyebrow">' + g.querySelector('.mm-eyebrow').innerHTML + '</span>' + [].slice.call(g.querySelectorAll('.mm-link')).map(function (a) {
        return '<a href="' + a.getAttribute('href') + '" class="mmb-link' + cur(a.getAttribute('href')) + '"><span>' + a.querySelector('span').innerHTML + '</span>' + CH + '</a>';
      }).join('') + '</div>';
    }).join('');
    var advs = [].slice.call(vp.querySelectorAll('.mm-adv'));
    var adv = function (i, t) { var a = advs[i], txt = a ? a.querySelector('div > span').innerHTML : t, lab = a ? a.querySelector('.text-label').innerHTML : 'Solution Advisor';
      return '<a href="solution-advisor.html" class="mmb-adv"><b>Not sure where to start?</b><span>' + txt + '</span><span class="mmb-adv-go">' + lab + '<i>' + CH + '</i></span></a>'; };
    var group = function (k, label, sub) {
      return '<button type="button" class="mmb-row' + ((k === 'services' && cur) ? '' : '') + '" data-go="' + k + '" aria-expanded="false" aria-controls="mmb-' + k + '"><span class="mmb-tx"><b>' + label + '</b><span>' + sub + '</span></span><span class="mmb-go">' + CH + '</span></button>';
    };
    var svcCur = /(^|\/)(managed-services|ai-services|cloud|cybersecurity|technology-resourcing)\.html$/.test(location.pathname.replace(/\.html$/,'') + '.html');
    var solCur = /(^|\/)(enterprise-applications|salesforce-crm|dynamics-365-crm|dynamics-365-erp|power-bi-data-analytics|digital-platforms)\.html$/.test(location.pathname.replace(/\.html$/,'') + '.html');
    box.innerHTML =
      '<div class="mmb" data-level="root">' +
        '<div class="mmb-stage">' +
          '<section class="mmb-pane mmb-root is-in" aria-label="Menu">' +
            group('services', 'Services', 'Managed IT, security, AI, cloud and talent') +
            group('solutions', 'Solutions', 'CRM, ERP, data and digital platforms') +
            '<nav class="mmb-links" aria-label="Pages">' + plain.map(function (a) { var h = a.getAttribute('href'); return '<a href="' + h + '" class="mmb-plain' + cur(h) + '">' + a.textContent + '</a>'; }).join('') + '</nav>' +
          '</section>' +
          '<section class="mmb-pane" id="mmb-services" data-pane="services" aria-label="Services" hidden>' +
            '<button type="button" class="mmb-back">' + BACK + 'Menu</button><span class="mmb-title">Services</span>' + svcRows +
            adv(0, 'Answer a few questions and get the services that fit your business.') +
          '</section>' +
          '<section class="mmb-pane" id="mmb-solutions" data-pane="solutions" aria-label="Solutions" hidden>' +
            '<button type="button" class="mmb-back">' + BACK + 'Menu</button><span class="mmb-title">Solutions</span>' + solFeat + solGroups +
            adv(1, 'Answer a few quick questions and find the right solution for your organisation.') +
          '</section>' +
        '</div>' +
        '<div class="mmb-foot">' + (cta ? '<a href="' + cta.getAttribute('href') + '" class="button button-primary mmb-cta"><div class="text-label">' + cta.textContent.trim() + '</div></a>' : '') + '</div>' +
      '</div>';
    var root = box.querySelector('.mmb'), stage = root.querySelector('.mmb-stage');
    var panesBy = {}; [].slice.call(root.querySelectorAll('.mmb-pane')).forEach(function (p) { panesBy[p.getAttribute('data-pane') || 'root'] = p; });
    if (svcCur) root.querySelector('[data-go="services"]').classList.add('is-current');
    if (solCur) root.querySelector('[data-go="solutions"]').classList.add('is-current');
    var go = function (k, focus) {
      var from = root.getAttribute('data-level'); if (from === k) return;
      var a = panesBy[from], b = panesBy[k], fwd = k !== 'root';
      b.hidden = false; b.scrollTop = 0;
      if (!RM) { b.classList.add(fwd ? 'from-r' : 'from-l'); void b.offsetWidth; }
      b.classList.remove('from-r', 'from-l'); b.classList.add('is-in');
      a.classList.remove('is-in'); if (!RM) a.classList.add(fwd ? 'to-l' : 'to-r');
      var done = function () { a.hidden = true; a.classList.remove('to-l', 'to-r'); };
      if (RM) done(); else setTimeout(done, 380);
      root.setAttribute('data-level', k);
      [].slice.call(root.querySelectorAll('[data-go]')).forEach(function (t) { t.setAttribute('aria-expanded', t.getAttribute('data-go') === k); });
      if (focus) { var f = fwd ? b.querySelector('.mmb-back') : root.querySelector('[data-go="' + from + '"]'); if (f) f.focus({ preventScroll: true }); }
    };
    root.addEventListener('click', function (e) {
      var g = e.target.closest('[data-go]'); if (g) { go(g.getAttribute('data-go'), e.detail === 0); return; }
      if (e.target.closest('.mmb-back')) { go('root', e.detail === 0); return; }
      if (e.target.closest('a') && nav.classList.contains('is-open')) burger.click();
    });
    /* the sheet locks the page behind it; closing returns to level 1 */
    var sync = function () {
      var on = nav.classList.contains('is-open');
      document.documentElement.classList.toggle('mmb-lock', on);
      if (!on && root.getAttribute('data-level') !== 'root') { var keep = RM; RM = true; go('root'); RM = keep; }
    };
    new MutationObserver(sync).observe(nav, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !nav.classList.contains('is-open')) return;
      if (root.getAttribute('data-level') !== 'root') go('root', true); else { burger.click(); burger.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 991 && nav.classList.contains('is-open')) burger.click(); });
  })();
})();
