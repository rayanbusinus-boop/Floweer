// سلوك ومحتوى مشترك للاتجاهات أ / ب / ج. الشكل كله في كل صفحة على حدة.
(() => {
  const $ = s => document.querySelector(s);
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    pin: svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'),
    heart: svg('<path d="M12 20s-8-4.9-8-11a4.4 4.4 0 0 1 8-2.5A4.4 4.4 0 0 1 20 9c0 6.1-8 11-8 11z"/>'),
    user: svg('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-4 4-5.5 7.5-5.5s6.3 1.5 7.5 5.5"/>'),
    mute: svg('<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4zM17 9.5l5 5M22 9.5l-5 5"/>'),
    loud: svg('<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4zM16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>')
  };
  const EX = '<span class="ex">مثال</span>';

  // ===== المحتوى =====
  const past = [
    {t:"ورشة فنية في May's Café", m:"مصراتة · ديسمبر 2026", img:"mays-01", href:"demo.html#mays"},
    {t:"ورشة الغزالة الخريفية", m:"Espresso Lab · نوفمبر 2026", img:"gazelle-01", href:"demo.html#gazelle"},
    {t:"ورشة تلوين المزهريات", m:"مصراتة · أكتوبر 2026", img:"mays-07", ex:true},
    {t:"ورشة باقات الخريف", m:"مصراتة · سبتمبر 2026", img:"gazelle-05", ex:true},
    {t:"ورشة ورد وقهوة", m:"مصراتة · أغسطس 2026", img:"mays-03", ex:true},
    {t:"ورشة الطاولة الطويلة", m:"مصراتة · يوليو 2026", img:"gazelle-04", ex:true}
  ];
  const comments = [
    ["تنسيق تصوير فعاليات وتفاصيل الورشة كلها 10000/10 🤎", "ورشة الغزالة", "gazelle"],
    ["كل مرة فكرة احلا 💕💕💕", "فيديو ورشة May's", "mays"],
    ["الله ع تفاصيل التفاصيل واااو كالعادة", "ورشة الغزالة", "gazelle"],
    ["مبدعه ومميزه🥹💖💖", "ورشة May's", "mays"],
    ["كالعادة مفيش غير الابداع 🙌🤎", "ورشة الغزالة", "gazelle"],
    ["الكريتف كذا كذا يا صاحبتي 👏🏻🪄", "ورشة May's", "mays"]
  ];
  const cities = ["الكل", "طرابلس", "بنغازي", "مصراتة", "الزاوية"];
  const upcoming = [
    {city:"مصراتة", t:"ورشة ورد الشتاء", d:"9", mo:"يناير", when:"السبت 4:00 م", place:"كافيه في وسط مصراتة", price:"250 د.ل", img:"mays-08", href:"demo.html#winter"},
    {city:"طرابلس", t:"ورشة رسم وورد", d:"23", mo:"يناير", when:"السبت", place:"المكان يتحدد", price:"السعر يتحدد", img:"mays-05", theme:"رسم وورد"},
    {city:"بنغازي", t:"ورشة ألوان الربيع", d:"13", mo:"فبراير", when:"السبت", place:"المكان يتحدد", price:"السعر يتحدد", img:"gazelle-12", theme:"ربيعي"}
  ];
  const themes = ["رسم وورد", "خريفي", "شتوي", "ربيعي", "بيلاتس وورد", "مناسبة خاصة", "فكرة ثانية"];

  // ===== الفيديو العلوي =====
  const v = $("#v"), snd = $("#snd"), reel = ["media/mays.mp4", "media/gazelle.mp4"];
  let ri = 0;
  v.muted = true;
  v.src = reel[0];
  v.play().catch(() => {});
  v.onended = () => { ri = (ri + 1) % reel.length; v.src = reel[ri]; v.play().catch(() => {}); };
  const drawSound = () => { snd.innerHTML = v.muted ? ICON.mute : ICON.loud; snd.setAttribute("aria-label", v.muted ? "تشغيل الصوت" : "كتم الصوت"); };
  snd.onclick = () => { v.muted = !v.muted; v.play().catch(() => {}); drawSound(); };
  drawSound();

  // ===== الشريط العلوي =====
  const top = $("#top");
  const onScroll = () => top.classList.toggle("solid", scrollY > Math.max(24, v.parentElement.offsetHeight - top.offsetHeight));
  addEventListener("scroll", onScroll, {passive:true});
  addEventListener("resize", onScroll);
  onScroll();
  const go = id => document.getElementById(id).scrollIntoView({behavior:"smooth"});
  document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));

  // ===== أبرز الورشات =====
  const grid = $("#grid"), all = $("#all");
  let open = false;
  function drawPast(){
    grid.innerHTML = past.slice(0, open ? past.length : 4).map(p => {
      const tag = p.href ? "a" : "div";
      return `<${tag} class="card"${p.href ? ` href="${p.href}"` : ""}>
        <div class="ph"><img src="media/${p.img}.jpg" alt="${p.t}" loading="lazy">${p.ex ? EX : ""}</div>
        <div class="body"><h3>${p.t}</h3><p>${p.m}</p></div></${tag}>`;
    }).join("");
    if(document.body.dataset.v === "a") all.innerHTML = (open ? "عرض أقل" : "عرض الكل") + svg('<path d="M19 12H5M11 6l-6 6 6 6"/>');
    else all.textContent = open ? "عرض أقل" : "رؤية الكل";
    all.setAttribute("aria-expanded", open);
  }
  all.onclick = () => { open = !open; drawPast(); if(!open) go("past"); };
  drawPast();

  // ===== التعليقات =====
  $("#comments").innerHTML = comments.map(([text, on, hash]) => `
    <article class="cm">
      <span class="av">${ICON.user}</span>
      <div class="cbody">
        <span class="who">تعليق من إنستغرام</span>
        <p>${text}</p>
        <a class="on" href="demo.html#${hash}">على ${on}</a>
      </div>
      <button class="like" type="button" aria-label="إعجاب" aria-pressed="false">${ICON.heart}</button>
    </article>`).join("");
  document.querySelectorAll(".like").forEach(b => b.onclick = () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"));

  // ===== الورشات القادمة =====
  const filters = $("#filters"), events = $("#events");
  let city = "الكل";
  function drawUpcoming(){
    filters.innerHTML = cities.map(c => `<button type="button" aria-pressed="${c === city}">${c}</button>`).join("");
    [...filters.children].forEach((b, i) => b.onclick = () => { city = cities[i]; drawUpcoming(); });
    const list = upcoming.filter(e => city === "الكل" || e.city === city);
    if(!list.length){
      events.innerHTML = `<div class="empty">${ICON.pin}<h3>ما فيش ورشة معلنة في ${city} توا</h3><p>اطلبيها مسبقاً بالمدينة والطابع اللي تحبيه.</p><button type="button" class="cta" id="ask">اطلبي ورشة في ${city}</button></div>`;
      $("#ask").onclick = () => ask(city);
      return;
    }
    events.innerHTML = list.map(e => `
      <article class="ev">
        <div class="evimg"><img src="media/${e.img}.jpg" alt="صورة مؤقتة من ورشة سابقة" loading="lazy"></div>
        <div class="date"><b>${e.d}</b><span>${e.mo}</span></div>
        <div class="evbody">
          <h3>${e.t} ${EX}</h3>
          <p class="meta">${ICON.cal}<span>${e.d} ${e.mo} 2027 · ${e.when}</span></p>
          <p class="meta">${ICON.pin}<span>${e.city} · ${e.place}</span></p>
          <div class="foot"><span class="price">${e.price}</span>
          ${e.href ? `<a class="cta" href="${e.href}">التفاصيل والحجز</a>` : `<button type="button" class="cta" data-city="${e.city}" data-theme="${e.theme}">سجّلي اهتمامك</button>`}</div>
        </div>
      </article>`).join("");
    events.querySelectorAll("button[data-city]").forEach(b => b.onclick = () => ask(b.dataset.city, b.dataset.theme));
  }

  // ===== الطلب المسبق (تجريبي، لا يُرسل ولا يُحفظ) =====
  $("#req").innerHTML = `
    <form id="rf">
      <label class="f"><span>المدينة</span>
        <select name="city" required><option value="">اختاري مدينتك</option>${cities.slice(1).map(c => `<option>${c}</option>`).join("")}<option>مدينة ثانية</option></select></label>
      <fieldset><legend>الطابع</legend><div class="themes">${themes.map(t => `<label class="th"><input type="radio" name="theme" value="${t}" required><span>${t}</span></label>`).join("")}</div></fieldset>
      <label class="f"><span>الاسم</span><input name="nm" required autocomplete="name"></label>
      <label class="f"><span>رقم الهاتف</span><input name="ph" type="tel" inputmode="tel" dir="ltr" required placeholder="09X XXXXXXX"></label>
      <label class="f"><span>ملاحظة (اختياري)</span><textarea name="note" rows="3"></textarea></label>
      <button class="send">ابعتي الطلب</button>
      <p class="demo-note">نموذج تجريبي: طلبك ما يتبعت لأحد وما يتحفظش.</p>
    </form>
    <div class="done" id="done" hidden role="status"></div>`;
  const rf = $("#rf"), done = $("#done");
  rf.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(rf);
    done.textContent = "";
    const add = (tag, text) => { const n = document.createElement(tag); n.textContent = text; done.append(n); return n; };
    add("h3", `تمام يا ${d.get("nm")}`);
    add("p", `طلب ورشة ${d.get("theme")} في ${d.get("city")}.`);
    add("p", "هذا تأكيد تجريبي على جهازك بس، ما انبعت شي لأحد.");
    const again = add("button", "طلب جديد"); again.type = "button"; again.className = "cta";
    again.onclick = () => { rf.reset(); rf.hidden = false; done.hidden = true; };
    rf.hidden = true; done.hidden = false;
    go("request");
  };
  function ask(c, theme){
    rf.hidden = false; done.hidden = true;
    rf.elements.city.value = c;
    if(theme) rf.querySelectorAll('[name="theme"]').forEach(r => r.checked = r.value === theme);
    go("request");
  }
  drawUpcoming();

  // ===== شريط التنقل بين الاتجاهات =====
  const here = document.body.dataset.v;
  document.body.insertAdjacentHTML("beforeend", `<nav class="switch" aria-label="الاتجاهات">
    <small>نسخة عرض مقترحة، مش الموقع الرسمي</small>
    <div>${[["a","أ"],["b","ب"],["c","ج"]].map(([f, n]) => `<a href="${f}.html"${f === here ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</div></nav>`);
})();

try{sessionStorage.setItem("dir",location.pathname.split("/").pop())}catch(e){}
