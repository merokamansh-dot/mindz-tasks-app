/* NOUR welcome section for the Z Cloud home page.
   Additive and fail-safe: it never edits the app bundle. It inserts one block before the first ".home-block" on the home page,
   only when (a) the Director has published it, or (b) the viewer is the Director (preview, clearly ribboned).
   If anything is missing (no session, no anchor, RPC error) it shows nothing. */
(function () {
  'use strict'
  if (window.__mzWelcome) return; window.__mzWelcome = 1
  var C = window.__MINDZ_CONFIG || {}
  if (!C.url || !C.anonKey || !window.supabase) return
  var KEY = 'sb-' + (C.url.replace(/^https?:\/\//, '').split('.')[0]) + '-auth-token'
  var state = { ws: null, status: null, at: 0, loading: false, expanded: null }
  var ID = 'nour-welcome'
  var panel = null

  function h(tag, attrs) {
    var e = document.createElement(tag), a = attrs || {}
    for (var k in a) { if (k === 'class') e.className = a[k]; else if (k === 'on') { for (var ev in a.on) e.addEventListener(ev, a.on[ev]) } else e.setAttribute(k, a[k]) }
    for (var i = 2; i < arguments.length; i++) { var c = arguments[i]; if (c == null || c === false) continue; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c) }
    return e
  }
  function token() { try { var r = JSON.parse(localStorage.getItem(KEY) || 'null'); return r && r.access_token ? r : null } catch (e) { return null } }
  function client(tok) { return window.supabase.createClient(C.url, C.anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, global: { headers: { Authorization: 'Bearer ' + tok } } }) }

  async function load() {
    var t = token(); if (!t || state.loading) return
    if (state.at && Date.now() - state.at < 120000) return   // throttles failures too
    state.loading = true; state.at = Date.now()
    try {
      var sb = client(t.access_token), uid = t.user && t.user.id
      if (!state.ws) { var m = await sb.from('workspace_members').select('workspace_id').eq('user_id', uid).limit(1); if (m.error || !m.data || !m.data.length) return; state.ws = m.data[0].workspace_id }
      var r = await sb.rpc('nour_welcome_status', { p_ws: state.ws }); if (r.error || !r.data) { state.status = null; return }
      state.status = r.data
      if (state.expanded === null) {
        state.expanded = !r.data.dismissed
        // Show once: after the first expanded display to a real employee (published, not the Director's preview),
        // record it at once, so later logins show only the slim bar with "Show welcome" to replay it.
        if (state.expanded && r.data.published) mark('dismiss')
      }
    } catch (e) { state.status = null } finally { state.loading = false; ensure() }
  }
  function mark(what) { var t = token(); if (!t || !state.ws) return; try { client(t.access_token).rpc('nour_welcome_mark', { p_ws: state.ws, p_what: what }) } catch (e) { /* non-critical */ } }

  var CSS = '#nour-welcome .nw-live{background:#f6f4ee;border-top:1px solid #d6e2f3;padding:12px 14px 16px}#nour-welcome .nw-live[hidden]{display:none}#nour-welcome .nw-lhead{display:flex;align-items:center;justify-content:space-between;margin:0 0 8px}#nour-welcome .nw-lhead button{min-height:36px;padding:6px 16px}' +
    '#nour-welcome{--b:#0D5FB3;--n:#020F22;font-family:inherit;margin:0 0 24px;border-radius:20px;overflow:hidden;background:#fff;color:var(--n);border:1px solid #d6e2f3;box-shadow:0 8px 30px rgba(13,95,179,.12);position:relative}' +
    '#nour-welcome *{box-sizing:border-box}#nour-welcome h2,#nour-welcome h3,#nour-welcome p{margin:0}' +
    '#nour-welcome .nw-ribbon{background:#FCFF59;color:var(--n);font-weight:700;font-size:13px;padding:6px 14px;text-align:center}' +
    '#nour-welcome .nw-hero{display:grid;grid-template-columns:1.15fr .85fr;background:linear-gradient(120deg,#fff 0%,#eaf2fc 100%)}' +
    '#nour-welcome .nw-copy{padding:36px 34px;display:flex;flex-direction:column;justify-content:center;gap:14px}' +
    '#nour-welcome .nw-eyebrow{color:var(--b);font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase}' +
    '#nour-welcome h2{font-size:clamp(26px,4vw,38px);line-height:1.12;font-weight:800}' +
    '#nour-welcome .nw-sub{font-size:17px;color:#3b4a60;max-width:34em}' +
    '#nour-welcome .nw-btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}' +
    '#nour-welcome button.nw-p,#nour-welcome button.nw-s,#nour-welcome button.nw-q,#nour-welcome a.nw-btn{font:inherit;font-weight:700;border-radius:999px;padding:12px 22px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;min-height:46px}' +
    '#nour-welcome .nw-p{background:var(--b);color:#fff;border:2px solid var(--b)}#nour-welcome .nw-s{background:#fff;color:var(--b);border:2px solid var(--b)}#nour-welcome .nw-q{background:none;color:#5b6b82;border:0;font-weight:500;text-decoration:underline;padding:8px 6px;min-height:40px}' +
    '#nour-welcome button:focus-visible,#nour-welcome a:focus-visible,#nour-welcome video:focus-visible{outline:3px solid #FCFF59;outline-offset:2px;box-shadow:0 0 0 5px var(--n)}' +
    '#nour-welcome .nw-face{background:var(--b);display:flex;align-items:center;justify-content:center;padding:26px 26px 64px;position:relative}' +
    '#nour-welcome .nw-face img{width:min(260px,70%);height:auto;aspect-ratio:1/1;flex:none;border-radius:50%;object-fit:cover;border:5px solid #fff;box-shadow:0 0 0 10px rgba(255,255,255,.22)}' +
    '#nour-welcome .nw-tag{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);background:#fff;color:var(--n);border-radius:999px;padding:6px 14px;font-size:13px;white-space:nowrap}#nour-welcome .nw-tag b{color:var(--b)}' +
    '#nour-welcome .nw-vid{padding:22px 34px 8px;background:#f4f8fd;border-top:1px solid #d6e2f3}#nour-welcome video{width:100%;max-height:70vh;border-radius:14px;background:#020F22;display:block}' +
    '#nour-welcome .nw-note{font-size:13px;color:#5b6b82;margin-top:8px}' +
    '#nour-welcome .nw-help{padding:30px 34px 10px}#nour-welcome .nw-help h3{font-size:24px;font-weight:800;margin-bottom:16px}' +
    '#nour-welcome .nw-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}' +
    '#nour-welcome .nw-c{background:#f4f8fd;border-radius:14px;padding:16px;border:1px solid #e1eaf6}#nour-welcome .nw-c b{display:flex;align-items:center;gap:10px;font-size:16px;margin-bottom:6px}' +
    '#nour-welcome .nw-c i{font-style:normal;background:var(--b);color:#fff;width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:13px;flex:none}#nour-welcome .nw-c span{font-size:14px;color:#3b4a60;display:block}' +
    '#nour-welcome .nw-ai{margin:18px 34px 30px;padding:18px 20px;border-radius:14px;background:var(--n);color:#fff;font-size:15px;line-height:1.5}#nour-welcome .nw-ai b{color:#FCFF59}' +
    '#nour-welcome .nw-bar{display:flex;align-items:center;gap:14px;padding:12px 18px;flex-wrap:wrap}#nour-welcome .nw-bar img{width:42px;height:42px;border-radius:50%;object-fit:cover}#nour-welcome .nw-bar span{flex:1;min-width:160px;font-weight:600}' +
    '@media(max-width:720px){#nour-welcome .nw-hero{grid-template-columns:1fr}#nour-welcome .nw-face{order:-1;padding:22px 22px 60px}#nour-welcome .nw-copy{padding:24px 20px}#nour-welcome .nw-vid{padding:16px 16px 6px}#nour-welcome .nw-help{padding:24px 16px 6px}#nour-welcome .nw-ai{margin:14px 16px 22px}#nour-welcome .nw-btns>*{flex:1 1 140px}}'

  var CATS = [
    ['HR Questions', 'Policies, benefits, working hours and how things work at MINDz.'],
    ['Leave & Requests', 'Check your balance, prepare leave and other requests, and follow their status.'],
    ['Onboarding & Employment', 'Joining steps, documents, contract and probation dates, your employment record.'],
    ['Performance & Development', 'Training, goals, check-ins and growth opportunities.'],
    ['Workplace Support', 'Raise a concern or a suggestion. NOUR helps you reach the right person.'],
    ['Reminders & Follow-ups', 'Tasks, deadlines and follow-ups, so nothing slips.'],
    ['Company Information', 'People, policies and useful information about MINDz.']
  ]

  // NOUR opens right here on the home page (same session, no second screen). Falls back to the standalone page only if the embed code is missing.
  var ctl = null
  function closeNour() { try { if (ctl && ctl.stop) ctl.stop() } catch (e) { /* ignore */ } ctl = null; try { if (window.speechSynthesis) speechSynthesis.cancel() } catch (e) { /* ignore */ } if (panel) { panel.hidden = true; while (panel.firstChild) panel.removeChild(panel.firstChild) } }
  function openNour(mode, base) {
    if (!window.__nourOpen) { location.href = base; return }
    closeNour()
    if (!panel) panel = h('div', { id: 'nour-live', class: 'nw-live' })
    var root = h('div', { id: 'nour-embed' })
    panel.appendChild(h('div', { class: 'nw-lhead' }, h('b', {}, mode === 'chat' ? 'Chat with NOUR' : 'Talk to NOUR'), h('button', { class: 'nw-s', type: 'button', on: { click: closeNour } }, 'Close')))
    panel.appendChild(root); panel.hidden = false
    var cur = document.getElementById(ID); if (cur && panel.parentNode !== cur) { /* rebuild moves the node under the section */ rebuild() }
    ctl = window.__nourOpen(root, mode)
    try { panel.scrollIntoView({ block: 'start', behavior: 'smooth' }) } catch (e) { /* ignore */ }
  }
  function talkBtn(cls, base) { return h('button', { class: cls, type: 'button', on: { click: function () { openNour('talk', base) } } }, 'Talk to NOUR') }
  function chatBtn(cls, base) { return h('button', { class: cls, type: 'button', on: { click: function () { openNour('chat', base) } } }, 'Chat with NOUR') }

  function build() {
    var st = state.status || {}, preview = !st.published && st.can_preview
    var sec = h('section', { id: ID, class: 'nw-compact', 'aria-label': 'NOUR, your People and Culture partner' })
    if (preview) sec.appendChild(h('div', { class: 'nw-ribbon', role: 'note' }, 'PREVIEW. Only you can see this until you publish it in NOUR, Control.'))
    var base = /github\.io$/.test(location.hostname) ? 'nour/' : 'https://merokamansh-dot.github.io/mindz-tasks-app/nour/'
    var vidBox = h('div', { class: 'nw-vid', hidden: '' })
    var video = null
    function toggleVideo() {
      if (!video) {
        video = h('video', { controls: '', preload: 'none', playsinline: '', poster: base + 'nour-intro-poster.jpg', 'aria-label': 'NOUR introduction video, 41 seconds, with English subtitles' },
          h('source', { src: base + 'nour-intro.mp4', type: 'video/mp4' }),
          h('track', { kind: 'subtitles', srclang: 'en', label: 'English', src: base + 'nour-intro.vtt', default: '' }),
          'Your browser cannot play this video.')
        video.addEventListener('play', function () { mark('video_seen') })
        vidBox.appendChild(video)
      }
      vidBox.hidden = !vidBox.hidden
      if (vidBox.hidden) { try { video.pause() } catch (e) { /* ignore */ } } else { try { video.play() } catch (e) { /* user can press play */ } }
    }
    sec.appendChild(h('div', { class: 'nw-c-top' },
      h('img', { src: (window.__nourPortrait || base + 'nour-portrait.jpg'), alt: '', width: '52', height: '52' }),
      h('div', {}, h('b', {}, 'NOUR'), h('span', {}, 'AI People & Culture Partner'))))
    sec.appendChild(h('p', { class: 'nw-c-sub' }, 'Ask about HR, leave, requests, tasks or MINDz. Type it or say it.'))
    sec.appendChild(h('div', { class: 'nw-c-btns' }, chatBtn('nw-p', base), talkBtn('nw-s', base)))
    if (panel && !panel.hidden) sec.appendChild(panel)
    sec.appendChild(h('button', { class: 'nw-q', type: 'button', on: { click: toggleVideo } }, '\u25B6 Meet NOUR (video)'))
    sec.appendChild(vidBox)
    var more = h('details', { class: 'nw-more' }, h('summary', {}, 'What can NOUR help with?'))
    var ul = h('ul', {}); CATS.forEach(function (c) { ul.appendChild(h('li', {}, h('b', {}, c[0]), ' ' + c[1])) }); more.appendChild(ul)
    more.appendChild(h('p', { class: 'nw-ai2' }, 'NOUR is an AI assistant. She cannot make final decisions on hiring, dismissal or pay.'))
    sec.appendChild(more)
    return sec
  }
  function rebuild() { var o = document.getElementById(ID); if (o) { var n = build(); o.parentNode.replaceChild(n, o) } }

  var raf = 0
  // The real Z Cloud home is <main class="hh"> with a ".hh-hero" greeting at the top. The block sits right under it.
  // (".home-block" is only the "brain in motion" tab of the About card, so it is a fallback only.)
  function slot() {
    var d = document.getElementById('nour-slot-d'), m = document.getElementById('nour-slot-m')
    if (d && d.parentNode && d.parentNode.offsetParent !== null) return d
    if (m && m.parentNode && m.parentNode.offsetParent !== null) return m
    return d || m
  }
  function ensure() {
    var st = state.status, cur = document.getElementById(ID)
    var show = !!st && (st.published || st.can_preview) && !!token()
    var sl = slot(), hero = document.querySelector('.hh-hero'), anchor = hero ? null : document.querySelector('.home-block')
    if (!show || (!sl && !hero && !anchor)) { if (cur) cur.remove(); return }
    if (sl) { if (cur && cur.parentNode === sl) return; if (cur) cur.remove(); sl.appendChild(build()); return }
    if (hero) { if (cur && cur.previousElementSibling === hero) return; if (cur) cur.remove(); hero.parentNode.insertBefore(build(), hero.nextSibling); return }
    if (cur && (cur.nextElementSibling === anchor || (cur.nextElementSibling && cur.nextElementSibling.id === 'mz-people'))) return
    if (cur) cur.remove()
    anchor.parentNode.insertBefore(build(), anchor)
  }
  function tick() {
    if (!document.querySelector('.hh-hero') && !document.querySelector('.home-block')) { var c = document.getElementById(ID); if (c) c.remove(); return }
    if (!document.getElementById(ID)) load()
    ensure()
  }
  var style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style)
  var style2 = document.createElement('style'); style2.textContent =
    '.nour-slot:empty{display:none}' +
    '#nour-welcome.nw-compact{margin:0;border-radius:18px;padding:14px;display:grid;gap:10px;box-shadow:0 1px 0 rgba(0,0,0,.04),0 8px 24px rgba(13,95,179,.10)}' +
    '#nour-welcome .nw-c-top{display:flex;gap:10px;align-items:center}#nour-welcome .nw-c-top img{width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #FCFF59;flex:none}' +
    '#nour-welcome .nw-c-top b{display:block;font-size:17px;font-weight:800;color:var(--n)}#nour-welcome .nw-c-top span{font-size:12.5px;color:#5b6b82}' +
    '#nour-welcome .nw-c-sub{font-size:13.5px;color:#3b4a60;line-height:1.45}' +
    '#nour-welcome .nw-c-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '#nour-welcome.nw-compact .nw-c-btns button{padding:9px 10px;font-size:14px;width:100%;justify-content:center}#nour-welcome .nw-lhead button.nw-s{padding:7px 16px;font-size:14px}' +
    '#nour-welcome.nw-compact button.nw-q{padding:2px 0;font-size:13px;justify-self:start}' +
    '#nour-welcome.nw-compact .nw-ribbon{border-radius:10px;font-size:12px;padding:5px 8px}' +
    '#nour-welcome.nw-compact .nw-vid{padding:0;background:none;border:0}#nour-welcome.nw-compact .nw-vid video{max-height:220px}' +
    '#nour-welcome .nw-more summary{cursor:pointer;font-size:13px;font-weight:700;color:var(--b);min-height:28px;display:flex;align-items:center}' +
    '#nour-welcome .nw-more ul{margin:8px 0 0;padding-left:18px;display:grid;gap:6px;font-size:12.5px;color:#3b4a60}#nour-welcome .nw-more li b{color:var(--n)}' +
    '#nour-welcome .nw-ai2{font-size:12px;color:#5b6b82;margin-top:8px}' +
    '#nour-welcome .nw-live:not([hidden]){position:fixed;right:16px;bottom:16px;z-index:9500;width:min(470px,calc(100vw - 24px));max-height:min(84vh,780px);overflow:auto;border:1px solid #d6e2f3;border-radius:18px;box-shadow:0 24px 70px rgba(2,15,34,.4)}' +
    '[data-theme=dark] #nour-welcome.nw-compact{background:#0f1a2b;border-color:#243650;color:#eaf1fb}[data-theme=dark] #nour-welcome .nw-c-top b,[data-theme=dark] #nour-welcome .nw-more li b{color:#fff}[data-theme=dark] #nour-welcome .nw-c-sub,[data-theme=dark] #nour-welcome .nw-more ul{color:#b8c6da}[data-theme=dark] #nour-welcome .nw-c-top span,[data-theme=dark] #nour-welcome .nw-ai2{color:#8fa3bf}' +
    ''
  document.head.appendChild(style2)
  window.addEventListener('resize', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; tick() }) })
  new MutationObserver(function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; tick() }) }).observe(document.body, { childList: true, subtree: true })
  window.addEventListener('hashchange', function () { state.at = 0; tick() })
  tick()
})()
