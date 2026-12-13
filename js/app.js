/* EnglishEasy – ứng dụng học tiếng Anh chạy hoàn toàn trên trình duyệt. */
(function () {
  "use strict";

  const LEVELS = ["A2", "B1", "B2", "C1"];
  const LEVEL_NAMES = { A2: "Sơ cấp", B1: "Trung cấp", B2: "Trung cao cấp", C1: "Cao cấp" };
  const DAILY_GOAL = 50; // XP mỗi ngày

  // ---------- Lưu trữ tiến độ ----------
  const STORE_KEY = "englisheasy:v1";
  const DAY = 24 * 60 * 60 * 1000;
  const INTERVALS = [0, 1, 3, 7, 14, 30]; // số ngày giữa các lần ôn theo "hộp" Leitner

  const defaultState = () => ({
    level: "A2",
    cards: {},            // id từ -> { box, due }
    xp: 0,
    streak: 0,
    lastDay: null,        // "YYYY-MM-DD" của ngày học gần nhất
    daily: { date: null, xp: 0 },
    done: {},             // id bài -> điểm cao nhất (0..1)
    placement: null,      // { level, score, total, date }
    reminder: { time: "21:00", notify: false, lastNotified: null },
    lib: {},              // url tài liệu -> true nếu đã học
  });

  let state = load();

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {};
      const s = Object.assign(defaultState(), saved);
      s.reminder = Object.assign(defaultState().reminder, saved.reminder);
      if (!LEVELS.includes(s.level)) s.level = "A2";
      return s;
    } catch {
      return defaultState();
    }
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

  const dateKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => dateKey(new Date());
  const todayXP = () => (state.daily.date === today() ? state.daily.xp : 0);

  // Cộng XP, cập nhật mục tiêu ngày và chuỗi ngày học liên tiếp
  function addXP(n) {
    const t = today();
    if (state.lastDay !== t) {
      state.streak = state.lastDay === dateKey(new Date(Date.now() - DAY)) ? state.streak + 1 : 1;
      state.lastDay = t;
    }
    if (state.daily.date !== t) state.daily = { date: t, xp: 0 };
    state.daily.xp += n;
    state.xp += n;
    save();
  }
  function markDone(id, score) { state.done[id] = Math.max(state.done[id] || 0, score); save(); }

  // ---------- Tiện ích ----------
  const $view = document.getElementById("view");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byLevel = (arr) => arr.filter((x) => x.level === state.level);
  const normalize = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();

  function speak(text, rate = 0.9) {
    if (!("speechSynthesis" in window)) return alert("Trình duyệt của bạn chưa hỗ trợ đọc văn bản.");
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    const voice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith("en"));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }
  if ("speechSynthesis" in window) speechSynthesis.getVoices();

  function html(s) { $view.innerHTML = s; $view.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  const on = (sel, fn) => { const el = document.getElementById(sel); if (el) el.onclick = fn; };

  // ---------- Lặp lại ngắt quãng ----------
  function cardState(id) { return state.cards[id] || { box: 0, due: 0 }; }
  function dueCards() { const now = Date.now(); return byLevel(VOCAB).filter((w) => cardState(w.id).due <= now); }
  function learnedCount(level) { return VOCAB.filter((w) => w.level === level && cardState(w.id).box >= 2).length; }
  function grade(id, remembered) {
    const c = cardState(id);
    c.box = remembered ? Math.min(c.box + 1, INTERVALS.length - 1) : 0;
    c.due = remembered ? Date.now() + INTERVALS[c.box] * DAY : Date.now() + 60 * 1000;
    state.cards[id] = c;
    addXP(remembered ? 5 : 2);
  }

  // Từ của ngày: cố định trong ngày, theo trình độ
  function wordOfDay() {
    const list = byLevel(VOCAB);
    const seed = today().split("-").join("") * 1;
    return list[seed % list.length];
  }

  function greeting() {
    const h = new Date().getHours();
    return h < 11 ? "Chào buổi sáng" : h < 14 ? "Chào buổi trưa" : h < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  }

  // ---------- Các màn hình ----------
  const views = {
    home() {
      const lvl = state.level;
      const xpToday = todayXP();
      const pct = Math.min(100, Math.round((xpToday / DAILY_GOAL) * 100));
      const total = byLevel(VOCAB).length;
      const learned = learnedCount(lvl);
      const due = dueCards().length;
      const lessons = [...byLevel(GRAMMAR), ...byLevel(READING)];
      const lessonsDone = lessons.filter((l) => state.done[l.id] >= 0.6).length;
      const w = wordOfDay();
      const studied = xpToday > 0;

      html(`
        <div class="card hero">
          <div>
            <h1>${greeting()}! 👋</h1>
            <p>${studied
              ? (pct >= 100 ? "Bạn đã hoàn thành mục tiêu hôm nay. Tuyệt vời! 🎉" : `Hôm nay bạn đã có ${xpToday} XP. Cố thêm chút nữa nhé!`)
              : "Hôm nay bạn chưa học. Chỉ cần 10–15 phút thôi!"}</p>
            <p style="margin-top:6px">Trình độ: <b>${lvl} · ${LEVEL_NAMES[lvl]}</b></p>
            <a class="btn" href="#flashcards">${studied ? "Học tiếp" : "Bắt đầu học"} →</a>
          </div>
          <div class="ring" style="--p:${pct}"><div>${xpToday}<small>/ ${DAILY_GOAL} XP</small></div></div>
        </div>

        ${state.placement ? "" : `
        <a class="card action notice" href="#placement">
          <span class="ico c2">🎯</span>
          <div><b>Chưa biết trình độ của mình?</b><p class="hint">Làm bài kiểm tra xếp trình độ 24 câu (khoảng 8 phút).</p></div>
        </a>`}

        <div class="grid">
          <div class="card stat"><span class="ico">🔥</span><div><div class="num">${state.streak}</div><div class="label">ngày liên tiếp</div></div></div>
          <div class="card stat"><span class="ico">⭐</span><div><div class="num">${state.xp}</div><div class="label">tổng XP</div></div></div>
          <div class="card stat"><span class="ico">🧠</span><div><div class="num">${learned}/${total}</div><div class="label">từ đã thuộc</div></div></div>
          <div class="card stat"><span class="ico">🏆</span><div><div class="num">${lessonsDone}/${lessons.length}</div><div class="label">bài đã qua</div></div></div>
        </div>

        <h2>Từ của ngày</h2>
        <div class="card list-item" id="wod">
          <div>
            <span style="font-size:1.4rem;font-weight:800">${esc(w.word)}</span>
            <span class="hint"> ${esc(w.ipa)} · ${esc(w.type)}</span>
            <div style="color:var(--primary);font-weight:700">${esc(w.vi)}</div>
            <div class="hint"><i>"${esc(w.example)}"</i></div>
          </div>
          <span class="btn secondary small">🔊</span>
        </div>

        <h2>Luyện tập</h2>
        <div class="grid-2">
          ${action("flashcards", "c1", "🃏", "Ôn từ vựng", due ? `${due} thẻ đang chờ ôn` : "Đã ôn hết thẻ hôm nay")}
          ${action("grammar", "c4", "📘", "Ngữ pháp", `${byLevel(GRAMMAR).length} chủ điểm, giải thích tiếng Việt`)}
          ${action("reading", "c3", "📖", "Đọc hiểu", `${byLevel(READING).length} bài đọc`)}
          ${action("listening", "c6", "🎧", "Nghe & chép chính tả", `${byLevel(LISTENING).length} câu`)}
          ${action("speaking", "c5", "🎤", "Luyện nói", `${byLevel(PHRASES).length} mẫu câu giao tiếp`)}
          ${action("library", "c2", "📚", "Thư viện tài liệu", `${LIBRARY.length} tài liệu IELTS`)}
        </div>

        <h2>Nhắc học</h2>
        <a class="card action" href="#reminder">
          <span class="ico c4">⏰</span>
          <div><b>Mỗi ngày lúc ${esc(state.reminder.time)}</b><p class="hint">Bấm để thêm lời nhắc vào lịch điện thoại / máy tính</p></div>
        </a>`);
      on("wod", () => speak(`${w.word}. ${w.example}`));
    },

    placement() {
      html(`
        <h1>🎯 Kiểm tra xếp trình độ</h1>
        <p class="sub">24 câu từ dễ đến khó (A2 → C1). Đừng đoán bừa — nếu không biết, hãy chọn <i>"Tôi không biết"</i> để kết quả chính xác hơn.</p>
        ${state.placement ? `<div class="card">Kết quả lần trước: <b>${state.placement.level}</b> (${state.placement.score}/${state.placement.total} câu đúng, ngày ${esc(state.placement.date)}).</div>` : ""}
        <div class="card">
          <div class="row"><span class="tag">⏱ ~8 phút</span><span class="tag">24 câu</span><span class="tag">Ngữ pháp + từ vựng</span></div>
          <p></p>
          <button class="btn" id="start">Bắt đầu kiểm tra</button>
        </div>`);
      on("start", runPlacement);
    },

    flashcards() {
      let queue = shuffle(dueCards());
      let flipped = false;
      const total = queue.length;

      function render() {
        if (!queue.length) return wordList();
        const w = queue[0];
        const done = total - queue.length;
        html(`
          <h1>🃏 Từ vựng ${state.level}</h1>
          <p class="sub">Nhìn từ, tự nhớ nghĩa, rồi chạm vào thẻ để kiểm tra.</p>
          <div class="progress"><div style="width:${(done / total) * 100}%"></div></div>
          <div class="card flash" id="card">
            <span class="tag">${esc(w.topic)}</span>
            <div class="word">${esc(w.word)}</div>
            <div class="ipa">${esc(w.ipa)} · ${esc(w.type)}</div>
            ${flipped ? `
              <div class="meaning" style="margin-top:14px">${esc(w.vi)}</div>
              <div class="example">"${esc(w.example)}"</div>`
            : `<p class="hint" style="margin-top:14px">👆 Chạm để xem nghĩa</p>`}
          </div>
          <div class="row">
            <button class="btn secondary" id="say">🔊 Nghe</button>
            ${flipped ? `
              <button class="btn bad" id="no">😕 Chưa nhớ</button>
              <button class="btn good" id="yes">😊 Nhớ rồi</button>` : ""}
            <span class="hint">Còn ${queue.length} thẻ · <a href="#" id="list">Xem danh sách từ</a></span>
          </div>`);
        on("card", () => { if (!flipped) { flipped = true; render(); } });
        on("say", () => speak(flipped ? `${w.word}. ${w.example}` : w.word));
        on("list", (e) => { e.preventDefault(); wordList(); });
        if (flipped) {
          on("yes", () => { grade(w.id, true); queue.shift(); flipped = false; render(); });
          on("no", () => { grade(w.id, false); queue.push(queue.shift()); flipped = false; render(); });
        }
      }

      function wordList(topic = "Tất cả") {
        const all = byLevel(VOCAB);
        const topics = ["Tất cả", ...new Set(all.map((w) => w.topic))];
        const list = topic === "Tất cả" ? all : all.filter((w) => w.topic === topic);
        html(`
          <h1>🃏 Từ vựng ${state.level}</h1>
          ${queue.length ? `<p class="sub">Còn ${queue.length} thẻ cần ôn. <a href="#flashcards" id="back">Tiếp tục ôn</a></p>`
            : `<div class="card" style="text-align:center"><p style="font-size:2rem;margin:0">🎉</p>
                <p><b>Hết thẻ cần ôn!</b> Các thẻ sẽ quay lại đúng lúc bạn sắp quên.</p>
                <a class="btn" href="#quiz">Làm bài kiểm tra từ</a></div>`}
          <h2>Danh sách từ (${all.length})</h2>
          <div class="chips">${topics.map((t) => `<button class="chip ${t === topic ? "active" : ""}" data-topic="${esc(t)}">${esc(t)}</button>`).join("")}</div>
          ${list.map((w) => `
            <div class="card list-item" data-say="${esc(w.word)}">
              <div><b>${esc(w.word)}</b> <span class="hint">${esc(w.ipa)} · ${esc(w.type)}</span><div>${esc(w.vi)}</div></div>
              <span class="tag">${"★".repeat(cardState(w.id).box) || "mới"}</span>
            </div>`).join("")}`);
        $view.querySelectorAll("[data-topic]").forEach((b) => (b.onclick = () => wordList(b.dataset.topic)));
        $view.querySelectorAll("[data-say]").forEach((el) => (el.onclick = () => speak(el.dataset.say)));
      }
      render();
    },

    quiz() {
      const pool = byLevel(VOCAB);
      const qs = shuffle(pool).slice(0, 10).map((w, i) => {
        const wrong = shuffle(pool.filter((x) => x.id !== w.id)).slice(0, 3);
        // Xen kẽ: nghĩa của từ / điền từ vào câu (khi tìm được từ trong câu ví dụ)
        const stem = w.word.split(" ").map((p) => p.replace(/[ey]$/, "") + "\\w*").join("\\s+");
        const re = new RegExp(`\\b${stem}`, "i");
        const fill = i % 2 === 1 && re.test(w.example);
        const options = shuffle([w, ...wrong]);
        return {
          prompt: fill
            ? `Điền từ thích hợp: <i>"${esc(w.example.replace(re, "_____"))}"</i>`
            : `<b style="font-size:1.4rem">${esc(w.word)}</b> nghĩa là gì?`,
          options: options.map((o) => (fill ? o.word : o.vi)),
          answer: options.indexOf(w),
          word: w,
        };
      });
      runQuiz({
        title: `✅ Kiểm tra từ vựng ${state.level}`,
        questions: qs,
        onAnswer: (q, ok) => { if (ok) grade(q.word.id, true); },
        onFinish: (score) => addXP(Math.round(score * 20)),
        again: () => views.quiz(),
      });
    },

    grammar() {
      const items = byLevel(GRAMMAR);
      html(`
        <h1>📘 Ngữ pháp ${state.level}</h1>
        <p class="sub">Mỗi chủ điểm có giải thích ngắn bằng tiếng Việt và bài tập kèm lời giải.</p>
        ${items.map((g) => `
          <div class="card list-item" data-id="${g.id}">
            <div><b>${esc(g.title)}</b><div class="hint">${g.questions.length} câu hỏi</div></div>
            ${badge(g.id)}
          </div>`).join("")}`);
      $view.querySelectorAll("[data-id]").forEach((el) => (el.onclick = () => grammarLesson(items.find((g) => g.id === el.dataset.id))));
    },

    reading() {
      const items = byLevel(READING);
      html(`
        <h1>📖 Đọc hiểu ${state.level}</h1>
        <p class="sub">Mẹo: chạm vào một từ trong bài để nghe cách đọc.</p>
        ${items.map((r) => `
          <div class="card list-item" data-id="${r.id}">
            <div><b>${esc(r.title)}</b><div class="hint">${r.text.split(" ").length} từ · ${r.questions.length} câu hỏi</div></div>
            ${badge(r.id)}
          </div>`).join("")}`);
      $view.querySelectorAll("[data-id]").forEach((el) => (el.onclick = () => readingLesson(items.find((r) => r.id === el.dataset.id))));
    },

    listening() {
      const items = shuffle(byLevel(LISTENING));
      let i = 0, correct = 0, checked = false;

      function render() {
        if (i >= items.length) {
          addXP(Math.round((correct / items.length) * 20));
          html(resultCard(`🎧 Nghe ${state.level}`, correct, items.length, null));
          on("again", () => views.listening());
          return;
        }
        const item = items[i];
        html(`
          <h1>🎧 Nghe & chép chính tả ${state.level}</h1>
          <p class="sub">Bấm nghe (bao nhiêu lần cũng được), rồi gõ lại câu bạn nghe được.</p>
          <div class="progress"><div style="width:${(i / items.length) * 100}%"></div></div>
          <div class="card">
            <div class="hint">Câu ${i + 1}/${items.length}</div>
            <div class="row" style="margin:10px 0 14px">
              <button class="btn" id="play">▶ Nghe</button>
              <button class="btn secondary" id="slow">🐢 Nghe chậm</button>
            </div>
            <input type="text" id="answer" placeholder="Gõ câu bạn nghe được..." autocomplete="off" autocapitalize="off" spellcheck="false" />
            <div id="fb" class="feedback"></div>
            <p></p>
            <button class="btn" id="check">Kiểm tra</button>
          </div>`);
        const input = document.getElementById("answer");
        on("play", () => speak(item.text, 0.9));
        on("slow", () => speak(item.text, 0.6));
        const check = () => {
          if (checked) { i++; checked = false; return render(); }
          const { html: diff, ratio } = compareWords(item.text, input.value);
          const ok = ratio >= 0.9;
          if (ok) correct++;
          checked = true;
          document.getElementById("fb").innerHTML = `
            <div class="${ok ? "ok" : "no"}">${ok ? "✔ Chính xác!" : `Đúng ${Math.round(ratio * 100)}% các từ`}</div>
            <div class="diff" style="margin-top:6px">${diff}</div>
            <div class="hint">Câu đúng: ${esc(item.text)}</div>`;
          document.getElementById("check").textContent = "Câu tiếp theo →";
        };
        on("check", check);
        input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
        input.focus();
        setTimeout(() => speak(item.text), 300);
      }
      render();
    },

    speaking() {
      const items = byLevel(PHRASES);
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      html(`
        <h1>🎤 Luyện nói ${state.level}</h1>
        <p class="sub">Nghe mẫu câu, rồi bấm 🎤 và đọc lại. Ứng dụng sẽ chấm độ chính xác.</p>
        ${SR ? "" : `<div class="card notice hint">⚠️ Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy dùng Google Chrome hoặc Microsoft Edge để chấm phát âm. Bạn vẫn có thể nghe mẫu và tự luyện.</div>`}
        ${items.map((p, idx) => `
          <div class="card">
            <span class="tag">${esc(p.situation)}</span>
            <p style="font-size:1.15rem;margin:10px 0 2px"><b>${esc(p.en)}</b></p>
            <p class="hint" style="margin:0 0 12px">${esc(p.vi)}</p>
            <div class="row">
              <button class="btn secondary small" data-say="${idx}">🔊 Nghe mẫu</button>
              ${SR ? `<button class="btn small" data-rec="${idx}">🎤 Nói</button>` : ""}
            </div>
            <div class="feedback" id="sfb-${idx}"></div>
          </div>`).join("")}`);
      $view.querySelectorAll("[data-say]").forEach((b) => (b.onclick = () => speak(items[b.dataset.say].en)));
      $view.querySelectorAll("[data-rec]").forEach((b) => (b.onclick = () => {
        const idx = b.dataset.rec;
        const fb = document.getElementById(`sfb-${idx}`);
        const rec = new SR();
        rec.lang = "en-US";
        rec.interimResults = false;
        rec.maxAlternatives = 3;
        b.disabled = true;
        b.textContent = "🎙 Đang nghe...";
        rec.onresult = (e) => {
          let best = { ratio: -1 };
          for (const alt of e.results[0]) {
            const r = compareWords(items[idx].en, alt.transcript);
            if (r.ratio > best.ratio) best = { ...r, said: alt.transcript };
          }
          const pct = Math.round(best.ratio * 100);
          if (pct >= 80) addXP(5);
          fb.innerHTML = `
            <div class="${pct >= 80 ? "ok" : "no"}">${pct >= 80 ? "👏 Rất tốt!" : "Thử lại nhé!"} Độ chính xác: ${pct}%</div>
            <div class="hint">Bạn nói: "${esc(best.said)}"</div>
            <div class="diff">${best.html}</div>`;
        };
        rec.onerror = (e) => { fb.innerHTML = `<div class="no">Không nghe được (${esc(e.error)}). Hãy cho phép dùng micro và thử lại.</div>`; };
        rec.onend = () => { b.disabled = false; b.textContent = "🎤 Nói"; };
        rec.start();
      }));
    },

    library() {
      const groups = [...new Set(LIBRARY.map((x) => x.group))];
      let filter = "";
      function render() {
        const f = normalize(filter);
        const doneCount = LIBRARY.filter((x) => state.lib[x.url || x.title]).length;
        const body = groups.map((g) => {
          const items = LIBRARY.filter((x) => x.group === g && (!f || normalize(x.title).includes(f)));
          if (!items.length) return "";
          return `<h2>${esc(g)} <span class="hint">(${items.length})</span></h2>` + items.map((x) => {
            const key = x.url || x.title;
            const done = !!state.lib[key];
            return `
              <div class="card lib-item ${done ? "done" : ""}">
                <input type="checkbox" data-key="${esc(key)}" ${done ? "checked" : ""} title="Đánh dấu đã học" />
                ${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>` : `<span style="flex:1;font-weight:600">${esc(x.title)}</span>`}
                ${x.url ? `<span class="tag">${linkKind(x.url)}</span>` : ""}
              </div>`;
          }).join("");
        }).join("");
        $view.querySelector("#libbody").innerHTML = body || `<p class="hint">Không tìm thấy tài liệu phù hợp.</p>`;
        $view.querySelector("#libcount").textContent = `${doneCount}/${LIBRARY.length} tài liệu đã học`;
        $view.querySelectorAll("[data-key]").forEach((c) => (c.onchange = () => {
          if (c.checked) state.lib[c.dataset.key] = true; else delete state.lib[c.dataset.key];
          save(); render();
        }));
      }
      html(`
        <h1>📚 Thư viện tài liệu</h1>
        <p class="sub">Tài liệu IELTS bạn đã sưu tầm. Bấm vào tên để mở, tích ô để đánh dấu đã học. <span id="libcount" class="tag"></span></p>
        <input type="search" id="libsearch" placeholder="🔍 Tìm tài liệu..." />
        <div id="libbody"></div>`);
      document.getElementById("libsearch").addEventListener("input", (e) => { filter = e.target.value; render(); });
      render();
    },

    reminder() {
      const r = state.reminder;
      const notifSupported = "Notification" in window;
      const perm = notifSupported ? Notification.permission : "unsupported";
      html(`
        <h1>⏰ Nhắc học mỗi ngày</h1>
        <p class="sub">Học đều đặn mỗi ngày quan trọng hơn học nhiều một lúc.</p>

        <div class="card">
          <b>Giờ nhắc học</b>
          <div class="row" style="margin-top:10px">
            <input type="time" id="rtime" value="${esc(r.time)}" />
            <span class="hint">mỗi ngày</span>
          </div>
        </div>

        <div class="card">
          <div class="row" style="align-items:flex-start">
            <span class="stat"><span class="ico c3">📅</span></span>
            <div style="flex:1;min-width:220px">
              <b>Cách 1 (khuyên dùng): Thêm vào lịch</b>
              <p class="hint" style="margin:4px 0 12px">Tải file lịch, mở nó trên điện thoại hoặc máy tính (Google Calendar, Lịch iPhone, Outlook). Lịch sẽ báo chuông mỗi ngày đúng giờ, kể cả khi bạn không mở ứng dụng.</p>
              <button class="btn" id="ics">📥 Tải lời nhắc vào lịch</button>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="row" style="align-items:flex-start">
            <span class="stat"><span class="ico c1">🔔</span></span>
            <div style="flex:1;min-width:220px">
              <b>Cách 2: Thông báo trên trình duyệt</b>
              <p class="hint" style="margin:4px 0 12px">Hiện thông báo khi đến giờ mà hôm nay bạn chưa học. Chỉ hoạt động khi trang EnglishEasy đang mở trên trình duyệt (có thể để ở tab khác).</p>
              ${!notifSupported ? `<p class="hint">Trình duyệt này không hỗ trợ thông báo.</p>`
                : perm === "denied" ? `<p class="hint">Bạn đã chặn thông báo. Hãy bật lại trong cài đặt trang của trình duyệt.</p>`
                : `<button class="btn ${r.notify && perm === "granted" ? "secondary" : ""}" id="notif">${r.notify && perm === "granted" ? "✔ Đã bật – bấm để tắt" : "🔔 Bật thông báo"}</button>`}
            </div>
          </div>
        </div>`);
      document.getElementById("rtime").addEventListener("change", (e) => { state.reminder.time = e.target.value || "21:00"; save(); });
      on("ics", downloadICS);
      on("notif", async () => {
        if (state.reminder.notify && Notification.permission === "granted") { state.reminder.notify = false; save(); return views.reminder(); }
        const p = await Notification.requestPermission();
        state.reminder.notify = p === "granted";
        save();
        if (p === "granted") new Notification("EnglishEasy", { body: `Đã bật nhắc học lúc ${state.reminder.time} mỗi ngày 👍` });
        views.reminder();
      });
    },
  };

  function action(hash, color, icon, title, hint) {
    return `<a class="card action" href="#${hash}"><span class="ico ${color}">${icon}</span><div><b>${title}</b><p class="hint">${esc(hint)}</p></div></a>`;
  }

  function linkKind(url) {
    if (/docs\.google\.com/.test(url)) return "Google Docs";
    if (/drive\.google\.com\/drive\/folders/.test(url)) return "Thư mục Drive";
    if (/drive\.google\.com/.test(url)) return "Google Drive";
    if (/facebook\.com/.test(url)) return "Facebook";
    return "Link";
  }

  // ---------- Bài kiểm tra xếp trình độ ----------
  function runPlacement() {
    const qs = PLACEMENT.map((q) => ({ ...q, options: [...q.options, "Tôi không biết"] }));
    const right = Object.fromEntries(LEVELS.map((l) => [l, 0]));
    let i = 0;

    function render() {
      if (i >= qs.length) return finish();
      const q = qs[i];
      html(`
        <h1>🎯 Kiểm tra xếp trình độ</h1>
        <div class="progress"><div style="width:${(i / qs.length) * 100}%"></div></div>
        <div class="card">
          <div class="hint">Câu ${i + 1}/${qs.length}</div>
          <p style="font-size:1.15rem;font-weight:600">${esc(q.q)}</p>
          <div class="options">${q.options.map((o, k) => `<button class="option" data-k="${k}">${esc(o)}</button>`).join("")}</div>
        </div>`);
      $view.querySelectorAll(".option").forEach((b) => (b.onclick = () => {
        if (Number(b.dataset.k) === q.answer) right[q.level]++;
        i++;
        render();
      }));
    }

    function finish() {
      // Trình độ = bậc cao nhất mà bạn đúng ít nhất 4/6 câu, và các bậc dưới cũng đạt ít nhất 3/6.
      let level = "A2";
      for (const l of LEVELS) {
        const lowerOk = LEVELS.slice(0, LEVELS.indexOf(l)).every((x) => right[x] >= 3);
        if (right[l] >= 4 && lowerOk) level = l;
      }
      const score = Object.values(right).reduce((a, b) => a + b, 0);
      const weak = right.A2 < 3;
      state.placement = { level, score, total: qs.length, date: new Date().toLocaleDateString("vi-VN") };
      save();
      addXP(10);
      html(`
        <h1>🎯 Kết quả xếp trình độ</h1>
        <div class="card hero">
          <div>
            <p>Trình độ phù hợp với bạn</p>
            <h1 style="font-size:2.6rem;margin:4px 0">${level}</h1>
            <p><b>${LEVEL_NAMES[level]}</b> · ${score}/${qs.length} câu đúng</p>
            <button class="btn" id="use">Học ở trình độ ${level} →</button>
          </div>
          <div style="font-size:4rem">🏅</div>
        </div>
        <div class="card">
          <b>Chi tiết theo trình độ</b>
          ${LEVELS.map((l) => `
            <div style="margin-top:10px"><div class="row" style="justify-content:space-between"><span>${l} · ${LEVEL_NAMES[l]}</span><span class="hint">${right[l]}/6</span></div>
            <div class="progress" style="margin:4px 0 0"><div style="width:${(right[l] / 6) * 100}%"></div></div></div>`).join("")}
          ${weak ? `<p class="hint" style="margin-top:14px">💡 Bạn nên bắt đầu từ A2 và học chậm, chắc. Phần mềm này dành cho người từ A2 trở lên, nên nếu thấy khó hãy ôn thêm kiến thức cơ bản.</p>` : ""}
        </div>
        <button class="btn secondary" id="redo">Làm lại bài kiểm tra</button>`);
      on("use", () => { setLevel(level); location.hash = "home"; });
      on("redo", runPlacement);
    }
    render();
  }

  // ---------- Nhắc học ----------
  function downloadICS() {
    const [hh, mm] = (state.reminder.time || "21:00").split(":");
    const d = new Date();
    const start = `${dateKey(d).replace(/-/g, "")}T${hh}${mm}00`;
    const endDate = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Number(hh), Number(mm) + 15);
    const end = `${dateKey(endDate).replace(/-/g, "")}T${String(endDate.getHours()).padStart(2, "0")}${String(endDate.getMinutes()).padStart(2, "0")}00`;
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const url = location.href.split("#")[0];
    // Giờ "floating" (không kèm múi giờ) = theo giờ địa phương của thiết bị
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//EnglishEasy//Reminder//VI", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:englisheasy-daily-${stamp}@englisheasy`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      "RRULE:FREQ=DAILY",
      "SUMMARY:📗 Học tiếng Anh 15 phút",
      `DESCRIPTION:Mở EnglishEasy và học từ vựng\\, ngữ pháp\\, nghe hoặc nói: ${url}`,
      `URL:${url}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Đến giờ học tiếng Anh rồi!", "TRIGGER:PT0M", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "nhac-hoc-tieng-anh.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // Khi trang đang mở: đến giờ mà hôm nay chưa học thì hiện thông báo (mỗi ngày một lần)
  function checkReminder() {
    const r = state.reminder;
    if (!r.notify || !("Notification" in window) || Notification.permission !== "granted") return;
    const now = new Date();
    const [hh, mm] = r.time.split(":").map(Number);
    const due = now.getHours() > hh || (now.getHours() === hh && now.getMinutes() >= mm);
    if (due && r.lastNotified !== today() && todayXP() === 0) {
      r.lastNotified = today();
      save();
      const n = new Notification("📗 Đến giờ học tiếng Anh rồi!", { body: `Từ của ngày: ${wordOfDay().word} – ${wordOfDay().vi}. Học 15 phút nhé!` });
      n.onclick = () => { window.focus(); location.hash = "flashcards"; };
    }
  }
  setInterval(checkReminder, 30 * 1000);

  // ---------- Bài ngữ pháp & đọc ----------
  function badge(id) {
    const s = state.done[id];
    if (s === undefined) return `<span class="tag">mới</span>`;
    return `<span class="tag">${s >= 0.6 ? "✔" : "↻"} ${Math.round(s * 100)}%</span>`;
  }

  function grammarLesson(g) {
    runQuiz({
      title: g.title,
      intro: `<div class="explain">${esc(g.explain)}</div><p class="pattern">💡 ${esc(g.pattern)}</p>`,
      questions: shuffle(g.questions).map((q) => {
        const opts = shuffle(q.options.map((o, i) => ({ o, i })));
        return { prompt: esc(q.q), options: opts.map((x) => x.o), answer: opts.findIndex((x) => x.i === q.answer), why: q.why };
      }),
      onFinish: (score) => { markDone(g.id, score); addXP(Math.round(score * 15)); },
      again: () => grammarLesson(g),
      back: "#grammar",
    });
  }

  function readingLesson(r) {
    const passage = r.text.split(/(\s+)/).map((t) => (/\s/.test(t) ? t : `<span class="w">${esc(t)}</span>`)).join("");
    runQuiz({
      title: r.title,
      intro: `<div class="row" style="margin-bottom:10px"><button class="btn secondary small" id="readall">🔊 Nghe cả bài</button></div><div class="passage">${passage}</div>`,
      keepIntro: true,
      questions: r.questions.map((q) => ({ prompt: esc(q.q), options: q.options, answer: q.answer })),
      onFinish: (score) => { markDone(r.id, score); addXP(Math.round(score * 15)); },
      again: () => readingLesson(r),
      back: "#reading",
      afterRender: () => {
        on("readall", () => speak(r.text));
        $view.querySelectorAll(".passage .w").forEach((el) => (el.onclick = () => speak(el.textContent.replace(/[^\w'-]/g, ""))));
      },
    });
  }

  // Bộ máy trắc nghiệm dùng chung
  function runQuiz({ title, intro = "", keepIntro = false, questions, onAnswer, onFinish, again, back, afterRender }) {
    let i = 0, correct = 0;
    function render() {
      if (i >= questions.length) {
        onFinish && onFinish(correct / questions.length);
        html(resultCard(title, correct, questions.length, back));
        on("again", again);
        return;
      }
      const q = questions[i];
      html(`
        ${back ? `<a href="${back}" class="hint">← Quay lại</a>` : ""}
        <h1>${esc(title)}</h1>
        ${i === 0 || keepIntro ? `<div class="card">${intro}</div>` : ""}
        <div class="progress"><div style="width:${(i / questions.length) * 100}%"></div></div>
        <div class="card">
          <div class="hint">Câu ${i + 1}/${questions.length}</div>
          <p style="font-size:1.1rem;font-weight:600">${q.prompt}</p>
          <div class="options">${q.options.map((o, k) => `<button class="option" data-k="${k}">${esc(o)}</button>`).join("")}</div>
          <div id="fb" class="feedback"></div>
        </div>`);
      afterRender && afterRender();
      const buttons = $view.querySelectorAll(".option");
      buttons.forEach((b) => (b.onclick = () => {
        const ok = Number(b.dataset.k) === q.answer;
        if (ok) correct++;
        onAnswer && onAnswer(q, ok);
        buttons.forEach((x) => { x.disabled = true; });
        buttons[q.answer].classList.add("correct");
        if (!ok) b.classList.add("wrong");
        document.getElementById("fb").innerHTML = `
          <div class="${ok ? "ok" : "no"}">${ok ? "✔ Đúng rồi!" : "✘ Chưa đúng."}</div>
          ${q.why ? `<div class="hint">${esc(q.why)}</div>` : ""}
          <p><button class="btn" id="next">${i + 1 < questions.length ? "Câu tiếp →" : "Xem kết quả"}</button></p>`;
        on("next", () => { i++; render(); });
        document.getElementById("next").focus({ preventScroll: true });
      }));
    }
    render();
  }

  function resultCard(title, correct, total, back) {
    const pct = Math.round((correct / total) * 100);
    const msg = pct >= 80 ? "Xuất sắc! 🌟" : pct >= 60 ? "Khá tốt! 👍" : "Cố lên, làm lại nhé! 💪";
    return `
      <h1>${esc(title)}</h1>
      <div class="card" style="text-align:center">
        <div style="font-size:3rem">${pct >= 80 ? "🌟" : pct >= 60 ? "👍" : "💪"}</div>
        <div style="font-size:2rem;font-weight:800">${correct}/${total}</div>
        <div class="hint">${pct}% · ${msg}</div>
        <p></p>
        <div class="row" style="justify-content:center">
          <button class="btn" id="again">Làm lại</button>
          <a class="btn secondary" href="${back || "#home"}">${back ? "Bài khác" : "Về trang chủ"}</a>
        </div>
      </div>`;
  }

  // So sánh câu đúng với câu người học gõ/nói (căn chỉnh theo dãy con chung dài nhất)
  function compareWords(target, attempt) {
    const t = normalize(target).split(" ");
    const a = normalize(attempt).split(" ").filter(Boolean);
    const dp = Array.from({ length: t.length + 1 }, () => new Array(a.length + 1).fill(0));
    for (let x = t.length - 1; x >= 0; x--)
      for (let y = a.length - 1; y >= 0; y--)
        dp[x][y] = t[x] === a[y] ? dp[x + 1][y + 1] + 1 : Math.max(dp[x + 1][y], dp[x][y + 1]);
    const matched = new Set();
    for (let x = 0, y = 0; x < t.length && y < a.length;) {
      if (t[x] === a[y]) { matched.add(x); x++; y++; }
      else if (dp[x + 1][y] >= dp[x][y + 1]) x++;
      else y++;
    }
    const out = target.split(/\s+/).map((w, k) => `<span class="${matched.has(k) ? "ok" : "miss"}">${esc(w)}</span>`).join(" ");
    return { html: out, ratio: t.length ? dp[0][0] / Math.max(t.length, a.length) : 0 };
  }

  // ---------- Điều hướng ----------
  function route() {
    const name = (location.hash || "#home").slice(1);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    (views[name] || views.home)();
    document.querySelectorAll(".sidenav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${views[name] ? name : "home"}`));
  }

  function setLevel(lvl) {
    state.level = lvl;
    save();
    document.querySelectorAll(".level-picker button").forEach((b) => b.classList.toggle("active", b.dataset.level === lvl));
    route();
  }

  document.querySelectorAll(".level-picker button").forEach((b) => (b.onclick = () => setLevel(b.dataset.level)));
  document.getElementById("reset").onclick = (e) => {
    e.preventDefault();
    if (confirm("Xóa toàn bộ tiến độ học? Không thể hoàn tác.")) { localStorage.removeItem(STORE_KEY); state = load(); setLevel("A2"); }
  };
  window.addEventListener("hashchange", route);
  // Bấm vào link trỏ tới đúng trang đang mở (vd. "← Quay lại" khi đang làm bài) thì vẽ lại trang đó
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href") === (location.hash || "#home") && a.id !== "reset") { e.preventDefault(); route(); }
  });
  setLevel(state.level);
  checkReminder();
})();
