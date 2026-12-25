/* مساعدة أستاذ محمد — ودجت الصفحة الشخصية. ملف واحد، بدون أي خدمة خارجية. */
(function () {
  'use strict';
  if (window.__MS_WIDGET__) return; window.__MS_WIDGET__ = 1;
  var css = `/* ألوان من الصفحة نفسها: --wall-bg #141923، --wood-dark #2c1810، --wood-mid #4a2c1d،
   --cork-base #b88b58، والعنبر #f59e0b، والأخضر #10b981، والكريمي #fff7db */
#msroot{position:fixed;bottom:18px;left:18px;z-index:99999;font-family:'Tajawal','Cairo','Segoe UI',Tahoma,sans-serif;direction:rtl;
  --p-wall:#141923;--p-navy:#101729;--p-wood-dark:#2c1810;--p-wood-mid:#4a2c1d;--p-wood-light:#6b422d;
  --p-cork:#b88b58;--p-cork-dark:#9c7142;--p-gold:#f59e0b;--p-gold-soft:#fcd34d;--p-cream:#fff7db;
  --p-green:#10b981;--p-sky:#38bdf8;--p-ink:#2c1810}
#msroot *{box-sizing:border-box;font-family:inherit}
.ms-btn{width:56px;height:56px;border-radius:50%;border:2px solid var(--p-gold);
  background:radial-gradient(circle at 30% 25%,var(--p-wood-light),var(--p-wood-dark) 70%);
  box-shadow:0 10px 24px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative}
.ms-btn:hover{transform:translateY(-2px)}
.ms-btn svg{width:26px;height:26px;fill:var(--p-cream)}
.ms-dot{position:absolute;top:1px;right:1px;width:12px;height:12px;border-radius:50%;background:var(--p-green);border:2px solid var(--p-wood-dark)}
.ms-pill{position:fixed;bottom:26px;left:84px;display:flex;align-items:center;gap:8px;padding:7px 13px;border-radius:999px;
  background:rgba(44,24,16,.95);border:1px solid rgba(245,158,11,.6);color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.4);cursor:pointer;white-space:nowrap}
.ms-pill b{font-size:13px;font-weight:800;color:var(--p-gold-soft)}
.ms-pill span{font-size:11px;color:#e8dcc8}
.ms-panel[hidden]{display:none!important}
.ms-panel{position:fixed;bottom:88px;left:18px;width:290px;height:480px;background:var(--p-cream);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;
  border:1px solid rgba(245,158,11,.55);box-shadow:0 20px 44px rgba(0,0,0,.5)}
.ms-panel{max-height:calc(100vh - 130px)}
.ms-panel.v-a{width:290px;height:480px;max-height:calc(100vh - 130px)}
.ms-panel.v-b{width:400px;height:540px;max-height:calc(100vh - 130px);border-radius:8px;border:1px solid var(--p-gold);
  box-shadow:0 6px 16px rgba(0,0,0,.28)}
.ms-head{background:linear-gradient(150deg,var(--p-wood-mid),var(--p-wood-dark));padding:10px 12px;display:flex;align-items:center;gap:9px;border-bottom:2px solid var(--p-gold)}
.ms-ava{width:36px;height:36px;border-radius:50%;background:var(--p-gold);color:var(--p-wood-dark);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;flex:0 0 auto;border:2px solid var(--p-cream)}
.ms-htxt{flex:1;min-width:0}
.ms-htxt b{display:block;color:var(--p-cream);font-size:13.5px;font-weight:800;line-height:1.3}
.ms-htxt i{display:block;color:#e6d5b8;font-size:10.4px;font-style:normal;margin-top:2px}
.ms-close{background:rgba(255,247,219,.14);border:0;color:var(--p-cream);width:26px;height:26px;border-radius:8px;font-size:14px;cursor:pointer;line-height:1}
.ms-body{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;background:#fdf8ea;padding:10px;display:flex;flex-direction:column;gap:8px;
  overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:#b88b58 transparent}
.ms-body::-webkit-scrollbar{width:6px}
.ms-body::-webkit-scrollbar-track{background:transparent}
.ms-body::-webkit-scrollbar-thumb{background:#c9a878;border-radius:999px}
.ms-body::-webkit-scrollbar-thumb:hover{background:#b88b58}
.ms-m{max-width:92%;padding:8px 9px;border-radius:12px;font-size:12.2px;line-height:1.65;color:var(--p-ink)}
.ms-bot{align-self:flex-start;background:var(--p-cream);border:1px solid #e7d9b4;border-top-right-radius:3px}
.ms-user{align-self:flex-end;background:var(--p-wood-mid);color:var(--p-cream);border-top-left-radius:3px}
.ms-ul{margin:5px 0 0;padding:0 15px 0 0;list-style:disc}
.ms-ul li{margin:2px 0}
.ms-small{margin-top:6px;font-size:11px;color:#7a6446;line-height:1.55}
.ms-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}
.ms-chip{font-size:10.6px;padding:5px 7px;border-radius:999px;border:1px solid #d8c69f;background:#fffdf3;color:var(--p-wood-mid);font-weight:700;cursor:pointer}
.ms-chip:hover{background:#fdf3d8}
.ms-actions{display:flex;flex-direction:column;gap:5px;margin-top:7px}
.ms-a{display:block;text-align:center;padding:9px;border-radius:9px;font-size:11.8px;font-weight:800;text-decoration:none;cursor:pointer}
.ms-a.p{background:var(--p-gold);color:var(--p-wood-dark)}
.ms-a.g{background:#fffdf3;border:1.5px solid var(--p-wood-mid);color:var(--p-wood-mid)}
.ms-form{background:#fffdf3;border:1px solid #e7d9b4;border-radius:11px;padding:9px;margin-top:8px;align-self:stretch}
.ms-fld{display:block;margin-bottom:7px}
.ms-fld span{display:block;font-size:10.6px;color:#7a6446;margin-bottom:3px}
.ms-fld input,.ms-fld select{width:100%;border:1px solid #d8c69f;border-radius:8px;padding:7px 9px;font-size:12px;color:var(--p-ink);background:#fff}
.ms-err{color:#b91c1c;font-size:10.6px;min-height:13px;line-height:1.5}
.ms-sub{margin-top:2px;background:var(--p-wood-mid);color:var(--p-cream);border:0;border-radius:8px;padding:9px;font-size:11.8px;font-weight:800;width:100%;cursor:pointer}
.ms-sub:disabled{opacity:.6;cursor:default}
.ms-foot{border-top:1px solid #e7d9b4;background:var(--p-cream);padding:7px 9px 8px}
.ms-inrow{display:flex;gap:6px;align-items:center}
.ms-in{flex:1;border:1px solid #d8c69f;border-radius:999px;padding:8px 12px;font-size:11.8px;color:var(--p-ink);background:#fffdf3;outline:none}
.ms-in::placeholder{color:#a3906c}
.ms-send{width:31px;height:31px;border-radius:50%;border:0;background:var(--p-wood-mid);color:var(--p-cream);font-size:13px;cursor:pointer;flex:0 0 auto}
.ms-disc{font-size:9.4px;color:#a3906c;margin-top:5px;text-align:center}
@media(max-width:640px){
  #msroot{bottom:14px;left:14px}
  .ms-btn{width:54px;height:54px}
  .ms-pill{display:none}
  .ms-panel{bottom:80px;left:16px;right:auto}
  .ms-panel,.ms-panel.v-a{width:min(280px,calc(100vw - 56px));height:auto;max-height:60vh}
  .ms-panel.v-b{width:min(360px,calc(100vw - 40px));height:auto;max-height:72vh}
  .ms-body{padding:9px;gap:7px}
  .ms-m{font-size:12.2px}
}
`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

/* مساعدة أستاذ محمد — نسخة بدون AI، كل الكلام في مكان واحد */
(function () {
  'use strict';

  var CFG = {
    api: 'https://sharara-platform-production.up.railway.app',
    wa: '201069485880',
    plans: 'https://sharara-platform-production.up.railway.app',
    telegram: 'https://t.me/codysec',
    whatsappChannel: 'https://tinyurl.com/kody-wa',
    youtube: 'https://www.youtube.com/@kodycode',
    leadPath: '/api/public/lead'
  };

  /* أسعار احتياطية لو السيرفر مردّش (آخر قراءة من /api/health) */
  var FALLBACK = { /* نسخة من /api/health بتاريخ 2026-12-25 16:40 */
    'p4': { label: 'رابعة ابتدائي', term1: '150', term2: '150', both: '200', review: '50', free: 3 },
    'p5': { label: 'خامسة ابتدائي', term1: '150', term2: '150', both: '200', review: '50', free: 3 },
    'p6': { label: 'سادسة ابتدائي', term1: '150', term2: '150', both: '200', review: '50', free: 3 },
    'p1': { label: 'أولى إعدادي', term1: '150', term2: '150', both: '200', review: '50', free: 2 },
    'p2': { label: 'تانية إعدادي', term1: '150', term2: '150', both: '200', review: '50', free: 2 },
    'p3': { label: 'تالتة إعدادي', term1: '150', term2: '150', both: '250', review: '100', free: 2 },
    's1': { label: 'أولى ثانوي', term1: '200', term2: '200', both: '350', review: '150', free: 2 },
    's2': { label: 'تانية ثانوي', term1: '200', term2: '200', both: '350', review: '250', free: 3 }
  };
  var GRADES = null; // بتتملى من السيرفر أو من الاحتياطي
  var state = { grade: null, name: '', phone: '', booking: false, sent: false };

  /* ---------------- النصوص ---------------- */
  var T = {
    title: 'مساعدة أستاذ محمد',
    sub: 'بردّ على أسئلتك عن المنصة والاشتراك',
    hi: 'أهلاً بيك، أنا مساعدة أستاذ محمد. أشرحلك منصة شرارة العلم والاشتراك، وأحجزلك مع الأستاذ لو حبيت. تحب نبدأ بإيه؟',
    chips: ['أسعار الاشتراك', 'إزاي أسجّل', 'احجز مع الأستاذ', 'قنوات الأستاذ'],
    askGrade: 'تحب أعرفك أسعار أنهي صف؟',
    gradeNone: 'الصف ده الأسعار بتتحدّث على المنصة نفسها. افتح صفحة الاشتراك وهتلاقي سعر الصف الحالي، ولو محتاج تفاصيل أكتر أقدر أحجزلك مع الأستاذ.',
    gradeNoneBtn: 'كلم الأستاذ على واتساب',
    priceIntro: function (label) { return 'أسعار ' + label + ' كده:'; },
    priceLines: function (g) {
      var out = [];
      if (g.term1) out.push('الترم الأول: ' + g.term1 + ' جنيه');
      if (g.term2) out.push('الترم التاني: ' + g.term2 + ' جنيه');
      if (g.both) out.push('الترمين مع بعض: ' + g.both + ' جنيه');
      if (g.review) out.push('فترة المراجعة: ' + g.review + ' جنيه');
      return out;
    },
    freeLine: function (n) { return n ? 'وفيه ' + n + ' حصص مجانية تقدر تشوفهم قبل ما تدفع أي حاجة.' : ''; },
    priceAfter: 'الباقات بتتفتح على المنصة، والدفع على صفحة الاشتراك. تحب أعملك إيه دلوقتي؟',
    signup: 'التسجيل ٤ خطوات وبسيطة:\n١) افتح المنصة واعمل حساب جديد برقم موبايلك وباسورد.\n٢) اختار صفك.\n٣) شوف الحصص المجانية الأول.\n٤) لما تقرر، اختار الباقة وحوّل على فودافون كاش أو إنستاباي، وبعدها الأستاذ بيفعّل حسابك.',
    signupPay: 'الدفع: فودافون كاش على 01069485880، أو إنستاباي على mohamedsharara59@instapay. ولو عندك صورة إثبات التحويل ابعتها على واتساب الأستاذ.',
    signupAfter: 'مهم: الدفع بيتم على صفحة الاشتراك، ومش بطلب منك رقم كارت ولا أي بيانات دفع هنا.',
    objIntro: 'قولي إيه اللي واقف قدامك وأنا أجاوبك:',
    objChips: ['غالي عليّا', 'مش فاضي للدروس', 'هسأل والدي الأول', 'مش متأكد إنها هتفيدني'],
    obj: {
      expensive: 'مفهوم. خليني أحطها في نصابها: الحصص المجانية بتخليك تشوف الشرح والامتحانات قبل ما تدفع، وباقة الترمين بتوفر عن الترمين لوحدهم. ولو المبلغ لسه تقيل، كلم الأستاذ وهو بيظبط الدفع معاك.',
      busy: 'الحصص مسجلة، فبتشوفها في أي وقت يناسبك وتكمل من حيث وقفت، والامتحانات بتتصحح لوحدها. مش لازم تحضر في ميعاد ثابت.',
      parents: 'طبعاً، الأفضل تستشير أهلك. لو حبيت، اقدر أبعتلك كل التفاصيل والأسعار في رسالة واحدة توريهم بيها.',
      doubt: 'سؤال منطقي. أحسن حاجة تجرب بنفسك: فيه حصص مجانية كاملة، تشوف الشرح والامتحان والتصحيح، وبعدها تقرر لو الباقة تستاهل.',
      after: 'تحب أعملك إيه؟'
    },
    bookingAsk: 'تحت أمرك. محتاجة ثلاث حاجات بس: الاسم، رقم الموبايل، والصف.',
    bookingFields: { name: 'الاسم', phone: 'رقم الموبايل', grade: 'الصف' },
    bookingPick: 'اختار صفك',
    bookingSend: 'أرسل الطلب للأستاذ',
    bookingSending: 'بيبعت…',
    bookingOk: 'تم استلام طلبك، الأستاذ هيكلمك.',
    bookingNeed: 'محتاجة الاسم ورقم موبايل صحيح (١١ رقم) والصف قبل ما أبعت.',
    bookingHandoff: 'تمام، فتحتلك واتساب الأستاذ ومكتوب فيه اسمك ورقمك وصفك. دوس إرسال هناك وهيوصل له على طول.',
    bookingFail: 'مش قادرة أوصل الطلب للمنصة دلوقتي. الزر اللي تحت بيفتح واتساب وبياخد بياناتك معاه جاهزة، فمش هتكتبها تاني.',
    waBtn: 'افتح واتساب الأستاذ',
    plansBtn: 'صفحة الاشتراك والدفع',
    channels: 'عند الأستاذ تلات قنوات، اختار اللي يناسبك:',
    channelsNote: 'المذكرات والملخصات على التليجرام، والتحديثات اليومية على الواتساب، والشروحات على يوتيوب.',
    chBtns: [
      ['قناة التليجرام — مذكرات وملخصات', 'telegram'],
      ['قناة الواتساب — تحديثات يومية', 'whatsappChannel'],
      ['قناة اليوتيوب — شروحات فيديو', 'youtube']
    ],
    fallback: 'مش متأكدة إني فهمت قصدك. أقدر أساعدك في أسعار الاشتراك، التسجيل، حجز مع الأستاذ، أو قنواته. تحب نبدأ بأنهي؟',
    disc: 'الدفع على صفحة الاشتراك · مفيش بيانات كارت هنا',
    ph: 'اكتب سؤالك'
  };

  window.MS_ASSISTANT = { CFG: CFG, FALLBACK: FALLBACK, T: T, state: state, GRADES: function () { return GRADES; } };
})();

/* واجهة الشات + منطق الردود */
(function () {
  var A = window.MS_ASSISTANT, CFG = A.CFG, T = A.T, S = A.state;
  var grades = {}, order = [], pricesReady = false, open = false;
  var NO_QUOTE = ['p5', 'p6', 's2']; // صفوف بتتحوّل للمنصة مهما كان السعر متسجل

  function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  /* ---------- البيانات: أسعار المنصة مع احتياطي ---------- */
  function loadPrices() {
    Object.keys(A.FALLBACK).forEach(function (k) { grades[k] = A.FALLBACK[k]; });
    order = Object.keys(A.FALLBACK);
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 3500);
    return fetch(CFG.api + '/api/health', ctl ? { signal: ctl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var s = (d && d.settings) || {}, gs = s.gradeSettings || {}, list = s.grades || [];
        if (!list.length) throw new Error('no grades');
        var next = {}, ord = [];
        list.forEach(function (g) {
          var x = gs[g.id] || {}, p = x.prices || {};
          next[g.id] = {
            label: g.short || g.label || g.id,
            term1: p.term1 || '', term2: p.term2 || '', both: p.both || '', review: p.review || '',
            free: x.freeLessonCount || 0
          };
          ord.push(g.id);
        });
        grades = next; order = ord; pricesReady = true;
        if (s.payment && s.payment.vodafone) CFG.vodafone = s.payment.vodafone;
        if (s.payment && s.payment.instapay) CFG.instapay = s.payment.instapay;
      })
      .catch(function () { /* بنكمل بالاحتياطي */ })
      .then(function () { clearTimeout(timer); return grades; });
  }

  /* ---------- بناء الواجهة ---------- */
  var root, panel, body, pill, btn;
  function mount() {
    root = el('div'); root.id = 'msroot'; root.setAttribute('dir', 'rtl');
    panel = el('div', 'ms-panel'); panel.hidden = true;
    panel.innerHTML =
      '<div class="ms-head"><div class="ms-ava">م</div>' +
      '<div class="ms-htxt"><b>' + esc(T.title) + '</b><i>' + esc(T.sub) + '</i></div>' +
      '<button class="ms-close" aria-label="قفل">✕</button></div>' +
      '<div class="ms-body" id="msBody"></div>' +
      '<div class="ms-foot"><div class="ms-inrow"><input class="ms-in" id="msInput" placeholder="' + esc(T.ph) + '"><button class="ms-send" id="msSend">➤</button></div>' +
      '<div class="ms-disc">' + esc(T.disc) + '</div></div>';
    pill = el('div', 'ms-pill', '<b>' + esc(T.title) + '</b><span>اسأليني</span>');
    btn = el('button', 'ms-btn');
    btn.setAttribute('aria-label', T.title);
    btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3C6.9 3 2.8 6.4 2.8 10.6c0 2.4 1.3 4.5 3.4 5.9-.2 1.4-.8 2.7-1.8 3.8 1.9-.2 3.6-.9 4.9-1.9 1 .2 1.9.3 2.9.3 5.1 0 9.2-3.4 9.2-7.6S17.1 3 12 3z"/></svg><span class="ms-dot"></span>';
    root.appendChild(panel); root.appendChild(pill); root.appendChild(btn);
    document.body.appendChild(root);
    body = panel.querySelector('#msBody');
    btn.onclick = function () { toggle(); };
    pill.onclick = function () { toggle(true); };
    panel.querySelector('.ms-close').onclick = function () { toggle(false); };
    panel.querySelector('#msSend').onclick = send;
    panel.querySelector('#msInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
  }
  function toggle(force) {
    open = force == null ? !open : force;
    panel.hidden = !open;
    pill.style.display = open ? 'none' : '';
    if (open && !body.dataset.started) { body.dataset.started = '1'; greeting(); }
    if (open) setTimeout(function () { var i = panel.querySelector('#msInput'); if (i) i.focus(); }, 60);
  }

  /* ---------- الرسائل ---------- */
  function bot(html, extra) {
    var m = el('div', 'ms-m ms-bot', html); body.appendChild(m);
    if (extra) m.appendChild(extra);
    scroll(); return m;
  }
  function user(text) { body.appendChild(el('div', 'ms-m ms-user', esc(text))); scroll(); }
  function scroll() { body.style.scrollBehavior = 'auto'; body.scrollTop = body.scrollHeight; body.style.scrollBehavior = ''; }
  function chips(list, onPick) {
    var box = el('div', 'ms-chips');
    list.forEach(function (c) { var b = el('button', 'ms-chip', esc(c)); b.onclick = function () { onPick(c); }; box.appendChild(b); });
    return box;
  }
  function actions(list) {
    var box = el('div', 'ms-actions');
    list.forEach(function (a) {
      var link = el('a', 'ms-a ' + (a.kind || 'g'), esc(a.label));
      link.href = a.href || '#'; if (a.href) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      if (a.onclick) link.onclick = function (e) { e.preventDefault(); a.onclick(); };
      box.appendChild(link);
    });
    return box;
  }

  /* ---------- الشاشات ---------- */
  function greeting() {
    bot(esc(T.hi), chips(T.chips, function (c) {
      user(c);
      if (c.indexOf('سعار') > -1 || c.indexOf('اشتراك') > -1) gradesScreen();
      else if (c.indexOf('سجّل') > -1 || c.indexOf('سجل') > -1) signupScreen();
      else if (c.indexOf('احجز') > -1 || c.indexOf('حجز') > -1) bookingScreen();
      else channelsScreen();
    }));
  }
  function gradesScreen() {
    bot(esc(T.askGrade), chips(order.map(function (k) { return grades[k].label; }), function (label) {
      user(label);
      var id = order.filter(function (k) { return grades[k].label === label; })[0];
      priceScreen(id);
    }));
  }
  function priceScreen(id) {
    var g = grades[id] || {};
    if (NO_QUOTE.indexOf(id) > -1 || (!g.term1 && !g.term2 && !g.both)) {
      bot(esc(T.gradeNone), actions([
        { label: T.plansBtn, kind: 'p', href: CFG.plans },
        { label: 'احجز مع الأستاذ', kind: 'g', onclick: function () { user('احجز مع الأستاذ'); bookingScreen(); } }
      ]));
      return;
    }
    var lines = T.priceLines(g);
    var html = '<b>' + esc(T.priceIntro(g.label)) + '</b><ul class="ms-ul">' +
      lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
      (T.freeLine(g.free) ? '<div class="ms-small">' + esc(T.freeLine(g.free)) + '</div>' : '');
    bot(html, actions([
      { label: T.plansBtn, kind: 'p', href: CFG.plans },
      { label: 'احجز مع الأستاذ', kind: 'g', onclick: function () { user('احجز مع الأستاذ'); bookingScreen(); } }
    ]));
  }
  function signupScreen() {
    bot(esc(T.signup).replace(/\n/g, '<br>') + '<div class="ms-small">' + esc(T.signupPay) + '</div>', actions([
      { label: T.plansBtn, kind: 'p', href: CFG.plans }
    ]));
    bot(esc(T.signupAfter));
  }
  function objectionsScreen() {
    bot(esc(T.objIntro), chips(T.objChips, function (c) { user(c); objection(c); }));
  }
  function objection(c) {
    var key = /غالي|تقيل|مبلغ/.test(c) ? 'expensive' : /فاضي|وقت/.test(c) ? 'busy' : /والدي|أهلي|اهلي/.test(c) ? 'parents' : 'doubt';
    bot(esc(T.obj[key]), actions([
      { label: T.plansBtn, kind: 'p', href: CFG.plans },
      { label: 'احجز مع الأستاذ', kind: 'g', onclick: function () { user('احجز مع الأستاذ'); bookingScreen(); } }
    ]));
  }
  function channelsScreen() {
    bot(esc(T.channels) + '<div class="ms-small">' + esc(T.channelsNote) + '</div>', actions(T.chBtns.map(function (b) {
      return { label: b[0], kind: 'g', href: CFG[b[1]] };
    })));
  }

  /* ---------- الحجز ---------- */
  function bookingScreen() {
    S.booking = true;
    var form = el('div', 'ms-form');
    form.innerHTML =
      '<label class="ms-fld"><span>' + esc(T.bookingFields.name) + '</span><input id="msName" autocomplete="name"></label>' +
      '<label class="ms-fld"><span>' + esc(T.bookingFields.phone) + '</span><input id="msPhone" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx"></label>' +
      '<label class="ms-fld"><span>' + esc(T.bookingFields.grade) + '</span><select id="msGrade"><option value="">' + esc(T.bookingPick) + '</option>' +
      order.map(function (k) { return '<option value="' + k + '">' + esc(grades[k].label) + '</option>'; }).join('') + '</select></label>' +
      '<div class="ms-err" id="msErr"></div>' +
      '<button class="ms-sub" id="msBook">' + esc(T.bookingSend) + '</button>';
    var m = bot(esc(T.bookingAsk), form);
    form.querySelector('#msBook').onclick = submitBooking;
    scroll();
  }
  function cleanPhone(v) {
    var d = String(v || '')
      .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
      .replace(/[^\d]/g, '');
    if (d.indexOf('0020') === 0) d = d.slice(4);
    else if (d.length === 12 && d.indexOf('20') === 0) d = d.slice(2);
    if (d.length === 10 && d.charAt(0) === '1') d = '0' + d;
    return d;
  }
  var sending = false;
  function submitBooking() {
    if (sending) return;
    var nameEl = document.getElementById('msName'), phoneEl = document.getElementById('msPhone'), gradeEl = document.getElementById('msGrade');
    var btnEl = document.getElementById('msBook'), err = document.getElementById('msErr');
    if (!nameEl || !phoneEl || !gradeEl || !btnEl || !err) return;
    var name = (nameEl.value || '').trim();
    var phone = cleanPhone(phoneEl.value);
    var gid = gradeEl.value;
    if (name.length < 2 || !/^01\d{9}$/.test(phone) || !gid) { err.textContent = T.bookingNeed; return; }
    err.textContent = '';
    S.name = name; S.phone = phone; S.grade = gid;
    sending = true; btnEl.disabled = true; btnEl.textContent = T.bookingSending;
    fetch(CFG.api + CFG.leadPath, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, phone: phone, grade: gid })
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = {};
        try { data = JSON.parse(txt) || {}; } catch (e) {}
        return { ok: r.ok, status: r.status, data: data };
      });
    }).then(function (res) {
      sending = false;
      if (res.ok && res.data && res.data.ok !== false) {
        btnEl.textContent = T.bookingSend;
        btnEl.disabled = true;
        S.sent = true;
        bot(esc(T.bookingOk), actions([{ label: T.plansBtn, kind: 'p', href: CFG.plans }]));
        return;
      }
      btnEl.disabled = false; btnEl.textContent = T.bookingSend;
      if (res.status === 400) {
        err.textContent = (res.data && (res.data.error || res.data.message)) || T.bookingNeed;
        return;
      }
      failBooking();
    }).catch(function () { sending = false; failBooking(); });
  }
  function failBooking() {
    var btnEl = document.getElementById('msBook');
    if (btnEl) { btnEl.disabled = false; btnEl.textContent = T.bookingSend; }
    bot(esc(T.bookingFail), actions([{ label: T.waBtn, kind: 'p', href: waLink() }]));
  }
  function waLink(extra) {
    var lines = ['السلام عليكم أستاذ محمد،'];
    if (S.name) lines.push('الاسم: ' + S.name);
    if (S.phone) lines.push('الموبايل: ' + S.phone);
    if (S.grade) lines.push('الصف: ' + ((grades[S.grade] || {}).label || S.grade));
    if (extra) lines.push(extra);
    if (!S.name) lines.push('عايز أسأل عن الاشتراك في منصة شرارة العلم.');
    return 'https://wa.me/' + CFG.wa + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  /* ---------- الكتابة الحرة ---------- */
  function send() {
    var inp = panel.querySelector('#msInput');
    var v = (inp.value || '').trim(); if (!v) return;
    inp.value = ''; user(v);
    var t = v.toLowerCase();
    if (/سلام|مرحب|ازيك|أهلا|اهلا/.test(t)) return bot(esc(T.hi));
    if (/بكام|كام|سعر|أسعار|اسعار|باقة|باقات|اشتراك|اشترك/.test(t)) return gradesScreen();
    if (/اسجل|أسجل|تسجيل|حساب|سجل/.test(t)) return signupScreen();
    if (/احجز|حجز|ميعاد|معاد|مقابلة/.test(t)) return bookingScreen();
    if (/قناة|قنوات|يوتيوب|تليجرام|تلجرام|فيديو|فيديوهات|شرح/.test(t)) return channelsScreen();
    if (/غالي|تقيل|فلوس|مبلغ|مش قادر/.test(t)) return objection('غالي');
    if (/فاضي|وقت/.test(t)) return objection('مش فاضي');
    if (/والدي|أهلي|اهلي|والدتي/.test(t)) return objection('هسأل والدي');
    if (/امتحان|امتحانات|تصحيح/.test(t)) return bot('الامتحانات على المنصة بتتصحح لوحدها وبتوريك الدرجة والغلطات على طول، وده جزء من الباقة. تحب أشوفك الباقات؟', actions([{ label: T.plansBtn, kind: 'p', href: CFG.plans }]));
    return bot(esc(T.fallback), chips(T.chips, function (c) {
      user(c);
      if (c.indexOf('سعار') > -1 || c.indexOf('اشتراك') > -1) gradesScreen();
      else if (c.indexOf('سجّل') > -1) signupScreen();
      else if (c.indexOf('احجز') > -1) bookingScreen();
      else channelsScreen();
    }));
  }


  /* ---------- للعرض والمراجعة بس ---------- */
  function demo(st) {
    if (!body.children.length) greeting();
    if (st === 'hi') return;
    if (st === 'grades') { user('أسعار الاشتراك'); return gradesScreen(); }
    if (st.indexOf('price-') === 0) { var gid = st.slice(6); user('أسعار الاشتراك'); gradesScreen(); user((grades[gid]||{}).label || gid); return priceScreen(gid); }
    if (st === 'price-p5') { user('أسعار الاشتراك'); gradesScreen(); user('خامسة ابتدائي'); return priceScreen('p5'); }
    if (st === 'signup') { user('إزاي أسجّل'); return signupScreen(); }
    if (st === 'objections') { user('غالي عليّا'); return objection('غالي'); }
    if (st === 'channels') { user('عندك فيديوهات شرح؟'); return channelsScreen(); }
    if (st === 'booking') { user('احجز مع الأستاذ'); bookingScreen(); return fillDemo(); }
    if (st === 'sent' || st === 'ok') {
      user('احجز مع الأستاذ'); bookingScreen(); fillDemo();
      mockLead(200, { ok: true });
      return submitBooking();
    }
    if (st === 'bad') {
      user('احجز مع الأستاذ'); bookingScreen(); fillDemo();
      mockLead(400, { ok: false, error: 'اكتب الاسم بالكامل (٣ حروف على الأقل).' });
      return submitBooking();
    }
    if (st === 'fail') {
      user('احجز مع الأستاذ'); bookingScreen(); fillDemo();
      mockLead(500, { ok: false });
      return submitBooking();
    }
    if (st === 'long') {
      var qs = ['الاشتراك بكام لأولى ثانوي؟', 'والترم التاني لوحده؟', 'طيب المراجعة بكام؟', 'وفيه كام حصة مجانية؟', 'إزاي أدفع؟'];
      var as = ['أولى ثانوي: الترم 200 جنيه، والترمين مع بعض 350، والمراجعة 150.',
                'الترم التاني لوحده 200 جنيه برضه، وباقة الترمين بتوفرلك 50.',
                'فترة المراجعة 150 جنيه، وبتفتح في وقتها على المنصة.',
                'فيه حصتين مجانية كاملين، تشوف الشرح والامتحان قبل ما تدفع.',
                'فودافون كاش على 01069485880 أو إنستاباي على mohamedsharara59@instapay، وبعدها الأستاذ بيفعّل حسابك.'];
      for (var i = 0; i < qs.length; i++) { user(qs[i]); bot(esc(as[i])); }
      bot(esc('ولو حبيت، أقدر أحجزلك مع الأستاذ أو أفتحلك صفحة الاشتراك.'), actions([{ label: T.plansBtn, kind: 'p', href: CFG.plans }, { label: 'احجز مع الأستاذ', kind: 'g', onclick: function () { user('احجز مع الأستاذ'); bookingScreen(); } }]));
      return;
    }
    if (st === 'fallback') { var i = panel.querySelector('#msInput'); i.value = 'المنصة بتشتغل على الموبايل؟'; return send(); }
  }
  function mockLead(status, body) {
    window.fetch = function (u) {
      if (String(u).indexOf('/api/public/lead') > -1) {
        return Promise.resolve({ ok: status >= 200 && status < 300, status: status, text: function () { return Promise.resolve(JSON.stringify(body || {})); } });
      }
      return Promise.resolve({ ok: true, status: 200, text: function () { return Promise.resolve('{}'); } });
    };
  }
  function fillDemo() {    document.getElementById('msName').value = 'محمد أحمد';
    document.getElementById('msPhone').value = '01012345678';
    document.getElementById('msGrade').value = 's1';
  }

  window.MS_UI = { demo: demo, mount: mount, loadPrices: loadPrices, openPanel: toggle, greeting: greeting, gradesScreen: gradesScreen, priceScreen: priceScreen, signupScreen: signupScreen, objectionsScreen: objectionsScreen, bookingScreen: bookingScreen, channelsScreen: channelsScreen, send: send, state: S };
})();


(function () {
  function boot() {
    if (!window.MS_UI || !window.MS_ASSISTANT) return;
    MS_UI.mount();
    MS_UI.loadPrices();
    try {
      var q = new URLSearchParams(location.search);
      if (q.get('chat') === 'open') setTimeout(function () { MS_UI.openPanel(true); }, 300);
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
