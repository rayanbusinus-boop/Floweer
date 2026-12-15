// خاص بالشكل أ: طرق عرض الفيديو والتعليقات بالصور
(() => {
  const $ = s => document.querySelector(s);
  const v = $("#v"), stage = $("#stage"), ctx = $("#glow").getContext("2d");

  // توهّج سينمائي من نفس الفيديو
  setInterval(() => { if(stage.dataset.mode === "cinema" && v.readyState > 1) ctx.drawImage(v, 0, 0, 36, 64); }, 120);

  const modes = [["cinema","سينمائي"],["wide","عريض"],["over","غامر"]];
  const box = $("#modes");
  function setMode(m){
    stage.dataset.mode = m;
    [...box.querySelectorAll("button")].forEach(b => b.setAttribute("aria-pressed", b.dataset.m === m));
    try{ localStorage.setItem("vmode", m); }catch(e){}
  }
  box.innerHTML = modes.map(([m,n]) => `<button type="button" data-m="${m}">${n}</button>`).join("");
  box.querySelectorAll("button").forEach(b => b.onclick = () => { setMode(b.dataset.m); scrollTo({top:0}); });
  let saved = "cinema"; try{ saved = localStorage.getItem("vmode") || saved; }catch(e){}
  setMode(modes.some(m => m[0] === saved) ? saved : "cinema");

  // التعليقات: نص، ومعه صور لو موجودة
  const heart = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-8-4.9-8-11a4.4 4.4 0 0 1 8-2.5A4.4 4.4 0 0 1 20 9c0 6.1-8 11-8 11z"/></svg>';
  const list = [
    {t:"أول مرة ننسق ورد وطلعت أحلى مما توقعت، اللوحة توا معلقة في داري 🥹", w:"mays", p:["mays-11","mays-10"]},
    {t:"تنسيق تصوير فعاليات وتفاصيل الورشة كلها 10000/10 🤎", w:"gazelle"},
    {t:"ميدالية الغزالة ما فارقتش شنطتي من يومها 🦌", w:"gazelle", p:["gazelle-10","gazelle-11"]},
    {t:"كل مرة فكرة احلا 💕💕💕", w:"mays"},
    {t:"التلوين لحاله فصلني عن الدنيا، والمكان يجنن.", w:"mays", p:["mays-07"]},
    {t:"الله ع تفاصيل التفاصيل واااو كالعادة", w:"gazelle"},
    {t:"مبدعه ومميزه🥹💖💖", w:"mays"}
  ];
  const names = {mays:"ورشة May's", gazelle:"ورشة الغزالة"};
  function draw(onlyPics){
    $("#comments").innerHTML = list.filter(c => !onlyPics || c.p).map(c => `
      <article class="rv">
        <span class="av">${c.p ? "و" : "م"}</span>
        <div class="cbody">
          <header><span>${c.p ? "وحدة من البنات" : "متابعة"}</span>${c.p ? '<span class="ex">مثال</span>' : '<span class="src">من إنستغرام</span>'}</header>
          <p>${c.t}</p>
          ${c.p ? `<div class="pics">${c.p.map(p => `<button type="button" aria-label="تكبير الصورة"><img src="media/${p}.jpg" alt="صورة مع التعليق" loading="lazy"></button>`).join("")}</div>` : ""}
          <div class="acts"><button type="button" class="lk" aria-pressed="false">${heart}<span>عجبني</span></button><a href="demo.html#${c.w}">${names[c.w]}</a></div>
        </div>
      </article>`).join("");
    document.querySelectorAll(".lk").forEach(b => b.onclick = () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"));
    document.querySelectorAll(".pics button").forEach(b => b.onclick = () => { $("#light img").src = b.querySelector("img").src; $("#light").hidden = false; });
  }
  $("#light").onclick = () => $("#light").hidden = true;
  const tabs = $("#tabs");
  tabs.innerHTML = '<button type="button" aria-pressed="true">الكل</button><button type="button" aria-pressed="false">بالصور</button>';
  [...tabs.children].forEach((b, i) => b.onclick = () => { [...tabs.children].forEach(x => x.setAttribute("aria-pressed", x === b)); draw(i === 1); });
  draw(false);
})();
