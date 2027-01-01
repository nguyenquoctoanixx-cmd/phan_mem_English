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
    plan: null,           // lộ trình đang học { level, pace, start, tasks, shifted }
    planHistory: [],      // các lộ trình đã hoàn thành
    heard: {},            // id câu nghe -> số lần đã nghe (ưu tiên câu mới)
    said: {},             // id mẫu câu -> số lần nói đạt
    accent: "en-US",      // giọng đọc và nhận diện: en-US | en-GB
  });

  let state = load();
  // Mẫu câu nói chưa có id: tạo id ổn định từ nội dung câu
  PHRASES.forEach((p) => { if (!p.id) p.id = "p-" + p.level.toLowerCase() + "-" + p.en.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40); });

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {};
      const s = Object.assign(defaultState(), saved);
      s.reminder = Object.assign(defaultState().reminder, saved.reminder);
      if (!LEVELS.includes(s.level)) s.level = "A2";
      if (!["en-US", "en-GB"].includes(s.accent)) s.accent = "en-US";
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

  // Đọc văn bản bằng giọng của trình duyệt. who: "A" | "B" | "N" để hội thoại có hai giọng khác nhau.
  function voicesFor(lang) {
    const vs = "speechSynthesis" in window ? speechSynthesis.getVoices() : [];
    const exact = vs.filter((v) => v.lang && v.lang.replace("_", "-") === lang);
    const en = vs.filter((v) => v.lang && v.lang.startsWith("en"));
    return exact.length ? [...exact, ...en.filter((v) => !exact.includes(v))] : en;
  }
  let speakToken = 0;
  function utter(text, rate, who) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = state.accent;
    u.rate = rate;
    const vs = voicesFor(state.accent);
    const v = who === "B" ? vs[1] || vs[0] : vs[0];
    if (v) u.voice = v;
    if (who === "B" && !(vs[1])) u.pitch = 1.35;
    return u;
  }
  function speak(text, rate = 0.9) {
    if (!("speechSynthesis" in window)) return alert("Trình duyệt của bạn chưa hỗ trợ đọc văn bản.");
    speakToken++;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter(text, rate));
  }
  // Đọc lần lượt nhiều câu (hội thoại); gọi speakLines([]) để dừng
  function speakLines(lines, rate = 0.9) {
    if (!("speechSynthesis" in window)) return lines.length && alert("Trình duyệt của bạn chưa hỗ trợ đọc văn bản.");
    const my = ++speakToken;
    speechSynthesis.cancel();
    lines.forEach(([who, text], k) => {
      const u = utter(text, rate, who);
      if (k < lines.length - 1) u.onend = () => { if (my !== speakToken) speechSynthesis.cancel(); };
      speechSynthesis.speak(u);
    });
  }
  if ("speechSynthesis" in window) speechSynthesis.getVoices();

  function html(s) { $view.innerHTML = s; $view.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  const on = (sel, fn) => { const el = document.getElementById(sel); if (el) el.onclick = fn; };

  // Văn bản tiếng Anh chạm được: mỗi câu là .s, mỗi từ là .w (chạm vào để xem nghĩa tiếng Việt)
  function enHTML(text) {
    const sents = String(text).match(/[^.!?]+(?:[.!?]+|$)\s*/g) || [String(text)];
    // Giữ nguyên khoảng trắng gốc (không làm "8 p.m." thành "8 p. m.")
    return sents.map((sent) =>
      `<span class="s">${sent.split(/([A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’-]*)/).map((t, i) => (i % 2 ? `<span class="w">${esc(t)}</span>` : esc(t))).join("")}</span>`,
    ).join("");
  }
  // Văn bản tiếng Việt chạm được (dịch cả cụm sang tiếng Anh)
  const viHTML = (text, en) => `<span class="vi-tr"${en ? ` data-en="${esc(en)}"` : ""}>${esc(text)}</span>`;

  // ---------- Lặp lại ngắt quãng ----------
  const NEW_PER_DAY = 20; // số từ mới tối đa mỗi ngày, để không bị quá tải
  function cardState(id) { return state.cards[id] || { box: 0, due: 0 }; }
  const isNew = (w) => !state.cards[w.id];
  function newLeftToday() { return Math.max(0, NEW_PER_DAY - (state.newToday && state.newToday.date === today() ? state.newToday.count : 0)); }
  // Thẻ đến hạn ôn + tối đa NEW_PER_DAY từ mới mỗi ngày
  function dueCards() {
    const now = Date.now();
    const list = byLevel(VOCAB);
    const reviews = list.filter((w) => !isNew(w) && cardState(w.id).due <= now);
    const fresh = list.filter(isNew).slice(0, newLeftToday());
    return [...reviews, ...fresh];
  }
  function learnedCount(level) { return VOCAB.filter((w) => w.level === level && cardState(w.id).box >= 2).length; }
  // countNew = false: không tính vào giới hạn từ mới/ngày (vd. trả lời đúng trong bài kiểm tra từ)
  function grade(id, remembered, countNew = true) {
    if (countNew && !state.cards[id]) {
      if (!state.newToday || state.newToday.date !== today()) state.newToday = { date: today(), count: 0 };
      state.newToday.count++;
    }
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
      const PI = planInfo();
      const planLeft = PI && !PI.finished ? PI.debt.length + PI.todayLeft.length : 0;

      html(`
        <div class="card hero">
          <div>
            <h1>${greeting()}! 👋</h1>
            <p>${PI && !PI.finished
              ? (planLeft ? `Hôm nay còn <b>${planLeft} bài</b> trong lộ trình (~${PI.minutesLeft} phút)${PI.debt.length ? `, gồm ${PI.debt.length} bài học bù` : ""}.` : "Bạn đã xong bài hôm nay trong lộ trình. Tuyệt vời! 🎉")
              : studied
              ? (pct >= 100 ? "Bạn đã hoàn thành mục tiêu hôm nay. Tuyệt vời! 🎉" : `Hôm nay bạn đã có ${xpToday} XP. Cố thêm chút nữa nhé!`)
              : "Hôm nay bạn chưa học. Chỉ cần 10–15 phút thôi!"}</p>
            <p style="margin-top:6px">Trình độ: <b>${lvl} · ${LEVEL_NAMES[lvl]}</b></p>
            ${PI && !PI.finished ? `<a class="btn" href="#plan">${planLeft ? "Học theo lộ trình" : "Xem lộ trình"} →</a>`
              : `<a class="btn" href="#flashcards">${studied ? "Học tiếp" : "Bắt đầu học"} →</a>`}
          </div>
          <div class="ring" style="--p:${pct}"><div>${xpToday}<small>/ ${DAILY_GOAL} XP</small></div></div>
        </div>

        ${planCard()}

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
        <div class="card list-item" style="cursor:default">
          <div>
            <span style="font-size:1.4rem;font-weight:800">${enHTML(w.word)}</span>
            <span class="hint"> ${esc(w.ipa)} · ${esc(w.type)}</span>
            <div style="color:var(--primary);font-weight:700">${viHTML(w.vi, w.word)}</div>
            <div class="hint"><i>"${enHTML(w.example)}"</i></div>
          </div>
          <button class="btn secondary small" id="wod">🔊</button>
        </div>
        <p class="hint">💡 Mẹo: chạm vào <b>từ tiếng Anh</b> bất kỳ để xem nghĩa tiếng Việt, chạm vào <b>chữ tiếng Việt</b> để dịch sang tiếng Anh.</p>

        <h2>Luyện tập</h2>
        <div class="grid-2">
          ${action("flashcards", "c1", "🃏", "Ôn từ vựng", due ? `${due} thẻ đang chờ ôn` : "Đã ôn hết thẻ hôm nay")}
          ${action("grammar", "c4", "📘", "Ngữ pháp", `12 thì + ${byLevel(GRAMMAR).length} chủ điểm ${state.level}`)}
          ${action("reading", "c3", "📖", "Đọc hiểu", `${byLevel(READING).length} bài đọc`)}
          ${action("listening", "c6", "🎧", "Luyện nghe", `${byLevel(LISTENING).length} câu · ${byLevel(LISTEN_TALKS).length} bài hội thoại`)}
          ${action("speaking", "c5", "🎤", "Luyện nói", `${byLevel(PHRASES).length} mẫu câu giao tiếp`)}
          ${action("aptis", "c1", "🏅", "Luyện thi Aptis", aptisHint())}
          ${action("library", "c2", "📚", "Thư viện tài liệu", `${LIBRARY.length} tài liệu`)}
        </div>

        <h2>Nhắc học</h2>
        <a class="card action" href="#reminder">
          <span class="ico c4">⏰</span>
          <div><b>Mỗi ngày lúc ${esc(state.reminder.time)}</b><p class="hint">Bấm để thêm lời nhắc vào lịch điện thoại / máy tính</p></div>
        </a>`);
      on("wod", () => speak(`${w.word}. ${w.example}`));
    },

    plan() { planView(); },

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
      runFlash({
        title: `🃏 Từ vựng ${state.level}`,
        sub: `Nhìn từ, tự nhớ nghĩa, rồi chạm vào thẻ để kiểm tra. Mỗi ngày học tối đa ${NEW_PER_DAY} từ mới, cộng với các từ đến hạn ôn.`,
        queue: shuffle(dueCards()),
        onList: (left) => wordList(left),
        onEnd: () => wordList(0),
      });
    },

    quiz() {
      const qs = vocabQuestions(byLevel(VOCAB), 10);
      runQuiz({
        title: `✅ Kiểm tra từ vựng ${state.level}`,
        questions: qs,
        onAnswer: (q, ok) => { if (ok) grade(q.word.id, true, false); },
        onFinish: (score) => addXP(Math.round(score * 20)),
        again: () => views.quiz(),
      });
    },

    grammar() {
      const items = byLevel(GRAMMAR);
      const tenseCard = (t) => `
        <div class="card list-item" data-id="${t.id}">
          <div><span class="tag">Thì ${t.tense}</span> <span class="tag">${t.level}</span>
            <div style="margin-top:6px"><b>${esc(t.vi)}</b></div><div class="hint">${esc(t.title)}</div></div>
          ${badge(t.id)}
        </div>`;
      html(`
        <h1>📘 Ngữ pháp</h1>
        <p class="sub">Mỗi bài có <b>cấu trúc</b>, <b>cách dùng</b>, <b>dấu hiệu nhận biết</b> và ví dụ song ngữ. Đọc lý thuyết xong mới làm bài luyện tập.</p>

        <h2>⏳ 12 thì tiếng Anh</h2>
        <details class="card">
          <summary><b>📋 Bảng tổng quan 12 thì</b> <span class="hint">(bấm để mở)</span></summary>
          <div class="table-wrap"><table class="gtable">
            <thead><tr><th>#</th><th>Thì</th><th>Khẳng định</th><th>Ví dụ</th></tr></thead>
            <tbody>${TENSES.map((t) => `<tr><td>${t.tense}</td><td><b>${esc(t.vi)}</b><div class="hint">${esc(t.title)}</div></td>
              <td><code>${esc(t.structure[0].form)}</code></td><td>${enHTML(t.structure[0].example)}</td></tr>`).join("")}</tbody>
          </table></div>
        </details>
        <div class="grid-2">${TENSES.map(tenseCard).join("")}</div>

        <h2>📚 Chủ điểm ngữ pháp ${state.level}</h2>
        ${items.map((g) => `
          <div class="card list-item" data-id="${g.id}">
            <div><b>${esc(g.title)}</b><div class="hint">Cấu trúc + ${g.questions.length} câu luyện tập</div></div>
            ${badge(g.id)}
          </div>`).join("")}
        <p class="hint">Muốn xem chủ điểm của trình độ khác? Chọn A2 · B1 · B2 · C1 ở góc trên.</p>`);
      $view.querySelectorAll("[data-id]").forEach((el) => (el.onclick = () =>
        grammarLesson([...TENSES, ...GRAMMAR].find((g) => g.id === el.dataset.id))));
    },

    reading() {
      const items = byLevel(READING);
      html(`
        <h1>📖 Đọc hiểu ${state.level}</h1>
        <p class="sub">Mẹo: chạm vào một từ trong bài để xem nghĩa tiếng Việt và nghe cách đọc.</p>
        ${items.map((r) => `
          <div class="card list-item" data-id="${r.id}">
            <div><b>${esc(r.title)}</b><div class="hint">${r.text.split(" ").length} từ · ${r.questions.length} câu hỏi</div></div>
            ${badge(r.id)}
          </div>`).join("")}`);
      $view.querySelectorAll("[data-id]").forEach((el) => (el.onclick = () => readingLesson(items.find((r) => r.id === el.dataset.id))));
    },

    listening() {
      const sents = byLevel(LISTENING), talks = byLevel(LISTEN_TALKS);
      const heard = seenCount(sents, "heard");
      const talksDone = talks.filter((t) => state.done[t.id] !== undefined).length;
      html(`
        <h1>🎧 Luyện nghe ${state.level}</h1>
        <p class="sub">${sents.length} câu và ${talks.length} bài nghe hiểu. Mỗi lượt ưu tiên những câu bạn <b>chưa nghe</b>, nên sẽ không lặp lại mãi vài câu.</p>
        ${accentChips(() => views.listening())}
        <div class="grid-2">
          <button class="card action" id="m-dict"><span class="ico c6">✍️</span><div><b>Chép chính tả</b><p class="hint">10 câu mỗi lượt · nghe rồi gõ lại cả câu · có gợi ý</p></div></button>
          <button class="card action" id="m-gap"><span class="ico c3">🧩</span><div><b>Điền từ còn thiếu</b><p class="hint">10 câu · nghe và điền 1–2 từ bị che (dễ hơn)</p></div></button>
        </div>
        <div class="card hint">Đã nghe <b>${heard}/${sents.length}</b> câu · đã làm <b>${talksDone}/${talks.length}</b> bài nghe hiểu.
          <div class="progress" style="margin-top:8px"><div style="width:${Math.round((heard / Math.max(1, sents.length)) * 100)}%"></div></div></div>
        <h2>💬 Nghe hiểu hội thoại</h2>
        <p class="hint">Nghe một đoạn hội thoại hoặc thông báo rồi trả lời câu hỏi, giống đề thi thật. Lời thoại hiện sau khi nộp bài.</p>
        ${talks.map((t) => `
          <div class="card list-item" data-talk="${t.id}">
            <div><b>${esc(t.title)}</b><div class="hint">${t.lines.length > 1 ? "Hội thoại" : "Bài nói"} · ${t.questions.length} câu hỏi</div></div>
            ${badge(t.id)}
          </div>`).join("")}`);
      on("m-dict", () => runListening(pickFresh(sents, 10, state.heard), { title: `✍️ Chép chính tả ${state.level}`, back: "#listening",
        again: () => views.listening() }));
      on("m-gap", () => runGapFill(pickFresh(sents, 10, state.heard), { title: `🧩 Điền từ còn thiếu ${state.level}`, back: "#listening" }));
      $view.querySelectorAll("[data-talk]").forEach((el) => (el.onclick = () => runTalk(talks.find((t) => t.id === el.dataset.talk))));
    },

    speaking() {
      const all = byLevel(PHRASES);
      const go = () => speakingList(pickFresh(all, 8, state.said), { title: `🎤 Luyện nói ${state.level}`, more: go });
      go();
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

  // Gợi ý trên thẻ Luyện thi Aptis ở trang chủ: dạng bài yếu nhất / số câu sai cần ôn
  function aptisHint() {
    const n = typeof APTIS_TESTS !== "undefined" ? APTIS_TESTS.length : 0;
    if (!APTIS) return `${n} đề thi thử đủ 5 kỹ năng`;
    const w = APTIS.weakest(), wrong = APTIS.wrongCount();
    if (w) return `Nên ôn: ${w.name} (${w.pct}% đúng)${wrong ? ` · ${wrong} câu sai cần ôn` : ""}`;
    if (wrong) return `${wrong} câu sai đang chờ ôn lại`;
    return `${n} đề thi thử, từ cơ bản đến nâng cao, đủ 5 kỹ năng`;
  }

  function linkKind(url) {
    if (/docs\.google\.com/.test(url)) return "Google Docs";
    if (/drive\.google\.com\/drive\/folders/.test(url)) return "Thư mục Drive";
    if (/drive\.google\.com/.test(url)) return "Google Drive";
    if (/facebook\.com/.test(url)) return "Facebook";
    return "Link";
  }

  // ---------- Các phiên học dùng chung (cho cả học tự do và lộ trình) ----------
  // Phiên thẻ từ: queue là danh sách từ; onEnd khi hết thẻ
  function runFlash({ title, sub, queue, onEnd, onList, back }) {
    let flipped = false;
    const total = queue.length;
    function render() {
      if (!queue.length) return onEnd();
      const w = queue[0];
      const done = total - queue.length;
      const fresh = isNew(w);
      html(`
        ${back ? `<a href="${back}" class="hint">← Quay lại</a>` : ""}
        <h1>${esc(title)}</h1>
        <p class="sub">${sub}</p>
        <div class="progress"><div style="width:${(done / total) * 100}%"></div></div>
        <div class="card flash" id="card">
          <span class="tag">${fresh ? "✨ Từ mới" : "🔁 Ôn tập"} · ${esc(w.topic)}</span>
          <div class="word">${esc(w.word)}</div>
          <div class="ipa">${esc(w.ipa)} · ${esc(w.type)}</div>
          ${flipped ? `
            <div class="meaning" style="margin-top:14px">${viHTML(w.vi, w.word)}</div>
            <div class="example">"${enHTML(w.example)}"</div>`
          : `<p class="hint" style="margin-top:14px">👆 Chạm để xem nghĩa</p>`}
        </div>
        <div class="row">
          <button class="btn secondary" id="say">🔊 Nghe</button>
          ${flipped ? `
            <button class="btn bad" id="no">😕 Chưa nhớ</button>
            <button class="btn good" id="yes">😊 Nhớ rồi</button>` : ""}
          <span class="hint">Còn ${queue.length} thẻ${onList ? ` · <a href="#" id="list">Xem danh sách từ</a>` : ""}</span>
        </div>`);
      on("card", () => { if (!flipped) { flipped = true; render(); } });
      on("say", () => speak(flipped ? `${w.word}. ${w.example}` : w.word));
      on("list", (e) => { e.preventDefault(); onList(queue.length); });
      if (flipped) {
        on("yes", () => { grade(w.id, true); queue.shift(); flipped = false; render(); });
        on("no", () => { grade(w.id, false); queue.push(queue.shift()); flipped = false; render(); });
      }
    }
    render();
  }

  // Danh sách từ của trình độ đang chọn (left = số thẻ còn cần ôn)
  function wordList(left, topic = "Tất cả", query = "") {
    const all = byLevel(VOCAB);
    const topics = ["Tất cả", ...new Set(all.map((w) => w.topic))];
    const q = query.trim().toLowerCase();
    const list = all.filter((w) => (topic === "Tất cả" || w.topic === topic) &&
      (!q || w.word.toLowerCase().includes(q) || w.vi.toLowerCase().includes(q)));
    const newLeft = newLeftToday();
    html(`
      <h1>🃏 Từ vựng ${state.level}</h1>
      ${left ? `<p class="sub">Còn ${left} thẻ cần ôn. <a href="#flashcards">Tiếp tục ôn</a></p>`
        : `<div class="card" style="text-align:center"><p style="font-size:2rem;margin:0">🎉</p>
            <p><b>Xong phần học hôm nay!</b> ${newLeft ? "" : `Bạn đã học đủ ${NEW_PER_DAY} từ mới hôm nay. `}Các thẻ sẽ quay lại đúng lúc bạn sắp quên.</p>
            <a class="btn" href="#quiz">Làm bài kiểm tra từ</a></div>`}
      <h2>Danh sách từ (${all.length})</h2>
      <input type="search" id="wsearch" placeholder="🔍 Tìm từ tiếng Anh hoặc nghĩa tiếng Việt..." value="${esc(query)}" />
      <p></p>
      <div class="chips">${topics.map((t) => `<button class="chip ${t === topic ? "active" : ""}" data-topic="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      <p class="hint">${list.length} từ · chạm vào từ để xem nghĩa và nghe phát âm</p>
      ${list.map((w) => `
        <div class="card list-item" style="cursor:default">
          <div><b>${enHTML(w.word)}</b> <span class="hint">${esc(w.ipa)} · ${esc(w.type)}</span>
            <div>${viHTML(w.vi, w.word)}</div>
            <div class="hint"><i>${enHTML(w.example)}</i></div></div>
          <span class="tag">${"★".repeat(cardState(w.id).box) || "mới"}</span>
        </div>`).join("")}`);
    $view.querySelectorAll("[data-topic]").forEach((b) => (b.onclick = () => wordList(left, b.dataset.topic, query)));
    const search = document.getElementById("wsearch");
    search.addEventListener("change", () => wordList(left, topic, search.value));
    search.addEventListener("keydown", (e) => { if (e.key === "Enter") wordList(left, topic, search.value); });
    if (query) search.focus();
  }

  // Câu hỏi trắc nghiệm từ vựng: xen kẽ hỏi nghĩa / điền từ vào câu
  function vocabQuestions(pool, n, distractors = pool) {
    const others = distractors.length >= 4 ? distractors : VOCAB;
    return shuffle(pool).slice(0, n).map((w, i) => {
      const wrong = shuffle(others.filter((x) => x.id !== w.id && x.vi !== w.vi)).slice(0, 3);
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
  }

  // Một câu hỏi ngữ pháp: đề chạm được để xem nghĩa; sau khi trả lời hiện câu hoàn chỉnh và lời giải
  function fillBlanks(q, opt) {
    const parts = opt.split(/\s*\/\s*/);
    let k = 0;
    return q.replace(/_{2,}/g, () => parts[Math.min(k++, parts.length - 1)]);
  }
  function grammarQ(q, lesson) {
    const opts = shuffle(q.options.map((o, i) => ({ o, i })));
    return {
      prompt: enHTML(q.q), options: opts.map((x) => x.o), answer: opts.findIndex((x) => x.i === q.answer),
      why: q.why, full: fillBlanks(q.q, q.options[q.answer]), lesson,
    };
  }
  // Câu hỏi ngữ pháp lấy từ các bài đã học
  function grammarQuestions(lessons, n) {
    return shuffle(lessons.flatMap((g) => g.questions.map((q) => ({ q, g })))).slice(0, n).map(({ q, g }) => grammarQ(q, g));
  }

  // ---------- So khớp câu khoan dung (dùng cho nghe và nói) ----------
  // Đưa hai câu về cùng một dạng: mở rộng viết tắt (I'm → I am), số → chữ, chính tả Anh-Anh → Anh-Mỹ, bỏ dấu câu.
  const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function numWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
    if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : "");
    if (n < 10000) return numWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + numWords(n % 1000) : "");
    return String(n);
  }
  const CONTR = [
    [/\bcan't\b/g, "can not"], [/\bcannot\b/g, "can not"], [/\bwon't\b/g, "will not"], [/\bshan't\b/g, "shall not"], [/\blet's\b/g, "let us"],
    [/n't\b/g, " not"], [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ve\b/g, " have"], [/'ll\b/g, " will"], [/'d\b/g, " would"],
    [/\b(he|she|it|that|what|there|here|who|where|how|when|this|everything|nothing|everyone)'s\b/g, "$1 is"],
  ];
  const BRIT = { practise: "practice", practised: "practiced", practising: "practicing", programme: "program", programmes: "programs", grey: "gray", jewellery: "jewelry", mum: "mom", tyre: "tire", tyres: "tires", cheque: "check", aeroplane: "airplane", enrol: "enroll", fulfil: "fulfill", manoeuvre: "maneuver", okay: "ok" };
  function amer(w) {
    if (BRIT[w]) return BRIT[w];
    return w
      .replace(/^(col|fav|behavi|neighb|lab|hon|hum|flav|harb|rum|endeav|sav)our(s|ed|ing|ite|ites|able|hood|hoods)?$/, "$1or$2")
      .replace(/^(real|organ|apolog|recogn|critic|emphas|summar|priorit|minim|maxim|special|standard|modern|util|memor|categor|character|general|visual|final|global|optim|author|civil|familiar|sympath|symbol|central|person|popular|revolution|social|urban)is(e|es|ed|ing|ation|ations|er|ers)$/, "$1iz$2")
      .replace(/^(analy|paraly)s(e|es|ed|ing)$/, "$1z$2")
      .replace(/^(cen|thea|me|li|fib|lus)tre(s|d)?$/, "$1ter$2")
      .replace(/^(travel|cancel|label|model|fuel|signal|level|counsel|equal|marvel)l(ed|ing|er|ers)$/, "$1$2");
  }
  function canon(s) {
    let t = ` ${String(s).toLowerCase().replace(/[’‘`´]/g, "'")} `;
    t = t.replace(/(\d{1,2}):(\d{2})/g, (m, h, mm) => ` ${numWords(+h)} ${+mm ? (+mm < 10 ? "oh " : "") + numWords(+mm) : ""} `);
    t = t.replace(/\$(\d+)(?:\.(\d{2}))?/g, (m, d, c) => ` ${numWords(+d)} dollars ${c && +c ? numWords(+c) : ""} `);
    t = t.replace(/(\d+)\s*%/g, "$1 percent").replace(/(\d+)°c?/g, "$1 degrees");
    t = t.replace(/(\d+)(st|nd|rd|th)\b/g, "$1").replace(/\b([ap])\.\s?m\b\.?/g, "$1m");
    for (const [re, r] of CONTR) t = t.replace(re, r);
    t = t.replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, "");
    return t.split(/\s+/).filter(Boolean).flatMap((w) => (/^\d+$/.test(w) ? numWords(+w).split(" ") : [amer(w)]));
  }
  // So khớp từng từ (dãy con chung dài nhất). Trả về HTML tô màu, tỉ lệ đúng và các từ còn thiếu.
  function compareWords(target, attempt, { sayMissed = false } = {}) {
    const words = String(target).split(/\s+/).filter(Boolean);
    const t = [], owner = [];
    words.forEach((w, k) => canon(w).forEach((x) => { t.push(x); owner.push(k); }));
    const a = canon(attempt);
    const dp = Array.from({ length: t.length + 1 }, () => new Array(a.length + 1).fill(0));
    for (let x = t.length - 1; x >= 0; x--)
      for (let y = a.length - 1; y >= 0; y--)
        dp[x][y] = t[x] === a[y] ? dp[x + 1][y + 1] + 1 : Math.max(dp[x + 1][y], dp[x][y + 1]);
    const hit = new Array(t.length).fill(false);
    for (let x = 0, y = 0; x < t.length && y < a.length;) {
      if (t[x] === a[y]) { hit[x] = true; x++; y++; }
      else if (dp[x + 1][y] >= dp[x][y + 1]) x++;
      else y++;
    }
    const okWord = words.map((_, k) => owner.every((o, i) => o !== k || hit[i]));
    const missed = words.filter((_, k) => !okWord[k]).map((w) => w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "")).filter(Boolean);
    const out = words.map((w, k) => okWord[k] ? `<span class="ok">${esc(w)}</span>`
      : `<span class="miss"${sayMissed ? ` data-sayw="${esc(w.replace(/[^A-Za-z0-9' -]/g, ""))}" title="Bấm để nghe từ này"` : ""}>${esc(w)}</span>`).join(" ");
    const lcs = dp[0][0];
    return {
      html: out, missed,
      ratio: t.length ? lcs / Math.max(t.length, a.length) : 0,           // chép chính tả: tính cả từ thừa
      speech: t.length ? lcs / Math.max(t.length, a.length - 2) : 0,     // nói: nới cho 1–2 từ thừa do máy nghe nhầm
    };
  }
  const sameWord = (a, b) => canon(a).join(" ") === canon(b).join(" ") && canon(a).length > 0;

  // Chọn n mục, ưu tiên mục ít luyện nhất (để không lặp lại mãi vài câu)
  function pickFresh(items, n, seen) {
    return shuffle(items).sort((x, y) => (seen[x.id] || 0) - (seen[y.id] || 0)).slice(0, n);
  }
  const bump = (bag, id) => { state[bag][id] = (state[bag][id] || 0) + 1; save(); };
  const seenCount = (items, bag) => items.filter((x) => state[bag][x.id]).length;

  // Chọn giọng đọc Anh-Mỹ / Anh-Anh
  function accentChips(rerender) {
    const a = state.accent;
    setTimeout(() => $view.querySelectorAll("[data-accent]").forEach((b) => (b.onclick = () => { state.accent = b.dataset.accent; save(); rerender(); })));
    return `<div class="chips" style="margin:0 0 10px"><span class="hint" style="align-self:center">Giọng:</span>
      <button class="chip ${a === "en-US" ? "active" : ""}" data-accent="en-US">🇺🇸 Anh-Mỹ</button>
      <button class="chip ${a === "en-GB" ? "active" : ""}" data-accent="en-GB">🇬🇧 Anh-Anh</button></div>`;
  }

  // ---------- Nghe ----------
  // Chép chính tả: nghe rồi gõ lại cả câu
  function runListening(items, { title, back, onFinish, again }) {
    let i = 0, correct = 0, checked = false, hints = 0;
    function render() {
      if (i >= items.length) {
        const score = correct / items.length;
        addXP(Math.round(score * 20));
        onFinish && onFinish(score);
        html(resultCard(title, correct, items.length, back || null));
        on("again", again || (() => runListening(shuffle(items), { title, back, onFinish })));
        return;
      }
      const item = items[i];
      hints = 0;
      html(`
        ${back ? `<a href="${back}" class="hint">← Quay lại</a>` : ""}
        <h1>${esc(title)}</h1>
        <p class="sub">Bấm nghe (bao nhiêu lần cũng được), rồi gõ lại câu bạn nghe được. Không cần gõ dấu câu hay viết hoa; viết tắt (I'm / I am) đều được chấp nhận.</p>
        <div class="progress"><div style="width:${(i / items.length) * 100}%"></div></div>
        <div class="card">
          <div class="hint">Câu ${i + 1}/${items.length} · ${item.text.split(/\s+/).length} từ</div>
          <div class="row" style="margin:10px 0 14px">
            <button class="btn" id="play">▶ Nghe</button>
            <button class="btn secondary" id="slow">🐢 Nghe chậm</button>
            <button class="btn secondary" id="hint">💡 Gợi ý</button>
          </div>
          <div id="hintbox" class="hint" style="margin-bottom:8px"></div>
          <input type="text" id="answer" placeholder="Gõ câu bạn nghe được..." autocomplete="off" autocapitalize="off" spellcheck="false" />
          <div id="fb" class="feedback"></div>
          <p></p>
          <button class="btn" id="check">Kiểm tra</button>
        </div>`);
      const input = document.getElementById("answer");
      on("play", () => speak(item.text, 0.9));
      on("slow", () => speak(item.text, 0.6));
      on("hint", () => {
        hints++;
        const ws = item.text.split(/\s+/);
        document.getElementById("hintbox").innerHTML = hints === 1
          ? `Câu có <b>${ws.length}</b> từ: ${ws.map((w) => `<code>${esc(w.replace(/[A-Za-z]/g, "_"))}</code>`).join(" ")}`
          : `Chữ cái đầu: ${ws.map((w) => `<code>${esc(w.replace(/^([^A-Za-z]*[A-Za-z])|[A-Za-z]/g, (m, f) => f || "_"))}</code>`).join(" ")}`;
        if (hints >= 2) document.getElementById("hint").disabled = true;
      });
      const check = () => {
        if (checked) { i++; checked = false; return render(); }
        const { html: diff, ratio } = compareWords(item.text, input.value);
        const ok = ratio >= 0.85;
        if (ok) correct++;
        checked = true;
        if (item.id) bump("heard", item.id);
        document.getElementById("fb").innerHTML = `
          <div class="${ok ? "ok" : "no"}">${ok ? "✔ Chính xác!" : `Đúng ${Math.round(ratio * 100)}% các từ`}</div>
          <div class="diff" style="margin-top:6px">${diff}</div>
          <div class="hint" style="margin-top:6px">Câu đúng: ${enHTML(item.text)}</div>
          ${item.vi ? `<div class="hint">Nghĩa: ${viHTML(item.vi, item.text)}</div>` : ""}`;
        document.getElementById("check").textContent = "Câu tiếp theo →";
      };
      on("check", check);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      input.focus();
      setTimeout(() => speak(item.text), 300);
    }
    render();
  }

  // Điền từ còn thiếu: nghe câu, gõ 1–2 từ bị che
  const STOP = new Set(typeof COMMON_WORDS === "undefined" ? [] : Object.keys(COMMON_WORDS).map((w) => w.toLowerCase()));
  function gapWords(text, n) {
    const ws = text.split(/\s+/);
    const cand = ws.map((w, k) => ({ k, core: w.replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, "") }))
      .filter((x) => x.core.length >= 4 && /^[A-Za-z']+$/.test(x.core) && !STOP.has(x.core.toLowerCase()) && x.k > 0);
    return shuffle(cand).slice(0, n).sort((a, b) => a.k - b.k);
  }
  function runGapFill(items, { title, back, onFinish }) {
    let i = 0, right = 0, total = 0, checked = false;
    function render() {
      if (i >= items.length) {
        const score = total ? right / total : 0;
        addXP(Math.round(score * 20));
        onFinish && onFinish(score);
        html(resultCard(title, right, total || 1, back || null));
        on("again", () => runGapFill(pickFresh(items, items.length, state.heard), { title, back, onFinish }));
        return;
      }
      const item = items[i];
      const gaps = gapWords(item.text, item.level === "A2" ? 1 : 2);
      const ws = item.text.split(/\s+/);
      const gk = new Map(gaps.map((g, j) => [g.k, j]));
      html(`
        ${back ? `<a href="${back}" class="hint">← Quay lại</a>` : ""}
        <h1>${esc(title)}</h1>
        <p class="sub">Nghe câu và gõ từ còn thiếu vào ô trống.</p>
        <div class="progress"><div style="width:${(i / items.length) * 100}%"></div></div>
        <div class="card">
          <div class="hint">Câu ${i + 1}/${items.length}</div>
          <div class="row" style="margin:10px 0 14px">
            <button class="btn" id="play">▶ Nghe</button>
            <button class="btn secondary" id="slow">🐢 Nghe chậm</button>
          </div>
          <p class="gapline">${ws.map((w, k) => {
            if (!gk.has(k)) return esc(w);
            const g = gaps[gk.get(k)];
            const [pre, post] = w.split(g.core);
            return `${esc(pre || "")}<input class="gap" data-j="${gk.get(k)}" size="${Math.max(4, g.core.length)}" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(post || "")}`;
          }).join(" ")}</p>
          <div id="fb" class="feedback"></div>
          <p></p>
          <button class="btn" id="check">Kiểm tra</button>
        </div>`);
      const inputs = [...$view.querySelectorAll(".gap")];
      on("play", () => speak(item.text, 0.9));
      on("slow", () => speak(item.text, 0.6));
      const check = () => {
        if (checked) { i++; checked = false; return render(); }
        checked = true;
        let ok = 0;
        inputs.forEach((inp) => {
          const g = gaps[inp.dataset.j];
          const good = sameWord(inp.value, g.core);
          if (good) ok++;
          inp.classList.add(good ? "good" : "bad");
          inp.disabled = true;
          if (!good) inp.insertAdjacentHTML("afterend", ` <b class="gapfix">${esc(g.core)}</b>`);
        });
        right += ok; total += gaps.length;
        bump("heard", item.id);
        document.getElementById("fb").innerHTML = `
          <div class="${ok === gaps.length ? "ok" : "no"}">${ok === gaps.length ? "✔ Chính xác!" : `Đúng ${ok}/${gaps.length} từ`}</div>
          <div class="hint" style="margin-top:6px">Cả câu: ${enHTML(item.text)}</div>
          ${item.vi ? `<div class="hint">Nghĩa: ${viHTML(item.vi, item.text)}</div>` : ""}`;
        document.getElementById("check").textContent = "Câu tiếp theo →";
      };
      on("check", check);
      inputs.forEach((inp, k) => inp.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;
        if (k + 1 < inputs.length && !checked) inputs[k + 1].focus(); else check();
      }));
      if (!gaps.length) { i++; return render(); }
      inputs[0].focus();
      setTimeout(() => speak(item.text), 300);
    }
    render();
  }

  // Nghe hiểu hội thoại/độc thoại: nghe cả bài (hai giọng), trả lời câu hỏi, rồi xem lời thoại
  const WHO = { A: "👤 A", B: "👥 B", N: "🎙️" };
  function runTalk(talk, { back = "#listening", onFinish } = {}) {
    const picks = {};
    let done = false;
    const play = (rate) => speakLines(talk.lines, rate);
    function render() {
      html(`
        <a href="${back}" class="hint" id="tback">← Quay lại</a>
        <h1>🎧 ${esc(talk.title)}</h1>
        <p class="sub"><span class="tag">${talk.level}</span> ${talk.lines.length > 1 ? "Hội thoại hai người" : "Bài nói"} · Nghe bao nhiêu lần cũng được, rồi chọn đáp án.</p>
        <div class="card">
          <div class="row">
            <button class="btn" id="play">▶ Nghe cả bài</button>
            <button class="btn secondary" id="slow">🐢 Nghe chậm</button>
            <button class="btn secondary" id="stop">⏹ Dừng</button>
          </div>
        </div>
        ${talk.questions.map((q, k) => `
          <div class="card">
            <p style="font-weight:600;margin-top:0">${k + 1}. ${enHTML(q.q)}</p>
            <div class="options">${q.options.map((o, j) => {
              const cls = done ? (j === q.answer ? "correct" : picks[k] === j ? "wrong" : "") : picks[k] === j ? "picked" : "";
              return `<button class="option ${cls}" data-q="${k}" data-o="${j}" ${done ? "disabled" : ""}>${esc(o)}</button>`;
            }).join("")}</div>
          </div>`).join("")}
        ${done ? `
          <div class="card" style="text-align:center"><div class="big">${talk.questions.filter((q, k) => picks[k] === q.answer).length}/${talk.questions.length}</div>
            <div class="row" style="justify-content:center"><button class="btn secondary" id="again">↻ Làm lại</button><a class="btn" href="${back}">Bài khác →</a></div></div>
          <h2>📝 Lời thoại</h2>
          <div class="card">${talk.lines.map(([who, text]) => `
            <div class="tline"><span class="tag">${WHO[who] || who}</span> ${enHTML(text)}
              <button class="btn secondary small" data-speak-line="${esc(text)}">🔊</button></div>`).join("")}
            <p class="hint" style="margin-bottom:0">💡 Chạm vào từ bất kỳ để xem nghĩa; bấm "Dịch cả câu" trong hộp nghĩa để hiểu cả câu.</p></div>`
          : `<div class="card" style="text-align:center"><button class="btn" id="submit">Nộp bài</button>
             <p class="hint" style="margin-bottom:0">Lời thoại sẽ hiện sau khi nộp bài.</p></div>`}`);
      on("play", () => play(0.9));
      on("slow", () => play(0.7));
      on("stop", () => speakLines([]));
      on("tback", () => speakLines([]));
      $view.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => { picks[b.dataset.q] = Number(b.dataset.o); render(); }));
      $view.querySelectorAll("[data-speak-line]").forEach((b) => (b.onclick = () => speak(b.dataset.speakLine)));
      on("submit", () => {
        const miss = talk.questions.length - Object.keys(picks).length;
        if (miss && !confirm(`Còn ${miss} câu chưa chọn. Vẫn nộp bài?`)) return;
        done = true;
        speakLines([]);
        const score = talk.questions.filter((q, k) => picks[k] === q.answer).length / talk.questions.length;
        markDone(talk.id, score);
        addXP(Math.round(score * 15));
        onFinish && onFinish(score);
        render();
      });
      on("again", () => { Object.keys(picks).forEach((k) => delete picks[k]); done = false; render(); play(0.9); });
    }
    render();
  }

  // ---------- Nói ----------
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const IN_APP = /FBAN|FBAV|FB_IAB|Instagram|Zalo|Line\/|MicroMessenger|TikTok/i.test(navigator.userAgent);
  const REC_ERR = {
    "no-speech": "Máy chưa nghe thấy giọng nói. Bấm 🎤, đợi dòng “Đang nghe…” hiện ra rồi nói ngay, to và rõ hơn một chút.",
    "not-allowed": "Ứng dụng chưa được phép dùng micro. Bấm biểu tượng ổ khóa (hoặc ⋮) cạnh địa chỉ web → Quyền → cho phép Micro, rồi tải lại trang.",
    "service-not-allowed": "Trình duyệt đang chặn nhận diện giọng nói. Hãy mở bằng Google Chrome (Android/máy tính) hoặc Safari (iPhone).",
    "audio-capture": "Không tìm thấy micro. Kiểm tra tai nghe/micro đã cắm chưa, hoặc ứng dụng khác đang dùng micro.",
    network: "Nhận diện giọng nói của trình duyệt cần mạng Internet. Kiểm tra kết nối rồi thử lại.",
    "language-not-supported": "Trình duyệt chưa hỗ trợ giọng này. Hãy thử chọn giọng Anh-Mỹ.",
  };
  // Chia câu dài thành các cụm ngắn (theo dấu phẩy và khoảng 4–6 từ) để luyện dễ hơn
  const BREAK = new Set(["and", "but", "or", "because", "so", "if", "when", "while", "that", "which", "who", "where", "to", "with", "for", "about", "before", "after", "although", "than", "in", "on", "at", "from"]);
  function chunks(text) {
    const out = [];
    for (const part of text.split(/(?<=[,;:–—])\s+/)) {
      const ws = part.split(/\s+/);
      let cur = [];
      ws.forEach((w, k) => {
        const rest = ws.length - k;
        if (cur.length >= 3 && rest >= 2 && (BREAK.has(w.toLowerCase()) && cur.length >= 3 || cur.length >= 6)) { out.push(cur.join(" ")); cur = []; }
        cur.push(w);
      });
      if (cur.length) out.push(cur.join(" "));
    }
    return out;
  }
  let activeRec = null;
  function recordInto(target, btn, fb, onScore) {
    if (activeRec) { activeRec.stop(); return; }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    const rec = new SR();
    activeRec = rec;
    rec.lang = state.accent;
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;
    const label = btn.textContent;
    btn.textContent = "⏹ Dừng";
    btn.classList.add("rec-on");
    fb.innerHTML = `<div class="hint">🎙 Đang nghe… hãy đọc: <b>${esc(target)}</b></div><div class="live"></div>`;
    const live = fb.querySelector(".live");
    let alts = [], interim = "", err = "";
    rec.onresult = (e) => {
      interim = [...e.results].map((r) => r[0].transcript).join(" ");
      live.textContent = interim;
      const last = e.results[e.results.length - 1];
      if (last.isFinal) alts = [...last].map((x) => x.transcript);
    };
    rec.onerror = (e) => { err = e.error; };
    rec.onend = () => {
      activeRec = null;
      btn.textContent = label;
      btn.classList.remove("rec-on");
      const heard = alts.length ? alts : interim ? [interim] : [];
      if (!heard.length) {
        if (err === "aborted") { fb.innerHTML = ""; return; }
        fb.innerHTML = `<div class="no">${esc(REC_ERR[err] || REC_ERR["no-speech"])}</div>`;
        return;
      }
      let best = { speech: -1 };
      for (const said of heard) {
        const r = compareWords(target, said, { sayMissed: true });
        if (r.speech > best.speech) best = { ...r, said };
      }
      const pct = Math.round(Math.min(1, best.speech) * 100);
      const lvl = pct >= 85 ? "good" : pct >= 65 ? "fair" : "bad";
      fb.innerHTML = `
        <div class="${lvl === "bad" ? "no" : "ok"}">${lvl === "good" ? "👏 Rất tốt!" : lvl === "fair" ? "👍 Khá tốt, chỉ cần sửa vài từ." : "Thử lại nhé!"} Độ chính xác: ${pct}%</div>
        <div class="hint">Máy nghe được: "${esc(best.said)}"</div>
        <div class="diff">${best.html}</div>
        ${best.missed.length ? `<div class="hint">🔴 Từ màu đỏ là từ máy chưa nghe rõ. <b>Bấm vào từ đỏ</b> để nghe cách đọc, rồi nói lại cả câu.</div>` : ""}`;
      fb.querySelectorAll("[data-sayw]").forEach((s) => (s.onclick = () => speak(s.dataset.sayw, 0.7)));
      onScore && onScore(pct);
    };
    try { rec.start(); } catch { rec.onend(); }
  }

  const SPEAK_TIPS = `
    <details class="card"><summary><b>💡 Mẹo để máy nghe rõ giọng bạn</b></summary>
      <ul class="notes">
        <li>Bấm 🎤, đợi dòng <b>“Đang nghe…”</b> rồi mới nói; nói xong im lặng 1 giây, máy sẽ tự chấm.</li>
        <li>Nói <b>liền mạch cả câu</b>, tốc độ vừa phải, không cần nói nhanh. Ngập ngừng lâu máy sẽ dừng nghe.</li>
        <li>Để điện thoại cách miệng khoảng một gang tay, chỗ yên tĩnh, tắt quạt/tivi gần đó.</li>
        <li>Câu dài khó nói? Bấm <b>✂️ Luyện từng cụm</b> để tập từng đoạn ngắn trước rồi mới nói cả câu.</li>
        <li>Từ nào hiện màu đỏ thì bấm vào để nghe lại cách đọc chậm.</li>
        <li>Viết tắt hay viết đầy đủ đều được tính đúng (I'm = I am), số đọc bằng chữ cũng được.</li>
        <li>Nếu mở ứng dụng từ Zalo/Facebook, micro thường bị chặn: hãy mở bằng <b>Chrome</b> (Android) hoặc <b>Safari</b> (iPhone).</li>
      </ul></details>`;

  // Luyện nói các mẫu câu; onDone: hiện nút "Đã luyện xong" (dùng cho lộ trình); more: đổi bộ câu khác
  function speakingList(items, { title, back, onDone, more }) {
    const rerender = () => speakingList(items, { title, back, onDone, more });
    const long = (p) => p.en.split(/\s+/).length > 6;
    html(`
      ${back ? `<a href="${back}" class="hint">← Quay lại</a>` : ""}
      <h1>${esc(title)}</h1>
      <p class="sub">Nghe mẫu câu, rồi bấm 🎤 và đọc lại. Từ 65% là đạt, từ 85% là rất tốt.${onDone ? " Đọc to mỗi câu ít nhất 3 lần rồi bấm <b>Đã luyện xong</b>." : ""}</p>
      ${accentChips(rerender)}
      ${IN_APP ? `<div class="card notice hint">⚠️ Bạn đang mở trong ứng dụng Zalo/Facebook… nên micro thường bị chặn. Bấm ⋮ hoặc ⋯ → <b>Mở bằng trình duyệt</b> (Chrome/Safari) để luyện nói.</div>`
        : SR ? "" : `<div class="card notice hint">⚠️ Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy dùng Google Chrome, Microsoft Edge hoặc Safari (iPhone). Bạn vẫn có thể nghe mẫu và tự luyện.</div>`}
      ${SPEAK_TIPS}
      ${items.map((p, idx) => `
        <div class="card">
          <span class="tag">${esc(p.situation)}</span> ${state.said[p.id] ? `<span class="tag">✔ đã nói ${state.said[p.id]} lần</span>` : ""}
          <p style="font-size:1.15rem;margin:10px 0 2px"><b>${enHTML(p.en)}</b></p>
          <p class="hint" style="margin:0 0 12px">${viHTML(p.vi, p.en)}</p>
          <div class="row">
            <button class="btn secondary small" data-say="${idx}">🔊 Nghe mẫu</button>
            <button class="btn secondary small" data-slow="${idx}">🐢 Chậm</button>
            ${SR ? `<button class="btn small" data-rec="${idx}">🎤 Nói</button>` : ""}
            ${long(p) ? `<button class="btn secondary small" data-chunk="${idx}">✂️ Luyện từng cụm</button>` : ""}
          </div>
          <div class="chunkbox" id="ck-${idx}" hidden></div>
          <div class="feedback" id="sfb-${idx}"></div>
        </div>`).join("")}
      ${more ? `<div class="card" style="text-align:center"><button class="btn secondary" id="spmore">🔄 Đổi bộ câu khác</button></div>` : ""}
      ${onDone ? `<div class="card" style="text-align:center"><button class="btn good" id="spdone">✔ Đã luyện xong</button></div>` : ""}`);
    on("spdone", () => { addXP(5); onDone(); });
    on("spmore", more);
    $view.querySelectorAll("[data-say]").forEach((b) => (b.onclick = () => speak(items[b.dataset.say].en)));
    $view.querySelectorAll("[data-slow]").forEach((b) => (b.onclick = () => speak(items[b.dataset.slow].en, 0.65)));
    $view.querySelectorAll("[data-rec]").forEach((b) => (b.onclick = () => {
      const p = items[b.dataset.rec];
      recordInto(p.en, b, document.getElementById(`sfb-${b.dataset.rec}`), (pct) => {
        if (pct >= 65) { addXP(pct >= 85 ? 5 : 3); if (p.id) bump("said", p.id); }
      });
    }));
    $view.querySelectorAll("[data-chunk]").forEach((b) => (b.onclick = () => {
      const idx = b.dataset.chunk, box = document.getElementById(`ck-${idx}`);
      box.hidden = !box.hidden;
      if (box.hidden || box.dataset.ready) return;
      box.dataset.ready = "1";
      const cs = chunks(items[idx].en);
      box.innerHTML = `<p class="hint" style="margin:8px 0 4px">Tập từng cụm: nghe → nói. Khi các cụm đều ổn, nói lại cả câu bằng nút 🎤 Nói ở trên.</p>` + cs.map((c, j) => `
        <div class="chunk"><span>${enHTML(c)}</span>
          <button class="btn secondary small" data-csay="${j}">🔊</button>
          ${SR ? `<button class="btn small" data-crec="${j}">🎤</button>` : ""}
          <div class="feedback" id="cfb-${idx}-${j}"></div></div>`).join("");
      box.querySelectorAll("[data-csay]").forEach((x) => (x.onclick = () => speak(cs[x.dataset.csay], 0.75)));
      box.querySelectorAll("[data-crec]").forEach((x) => (x.onclick = () => recordInto(cs[x.dataset.crec], x, document.getElementById(`cfb-${idx}-${x.dataset.crec}`))));
    }));
  }

  // ---------- Lộ trình học theo ngày ----------
  const PACES = {
    nhe: { name: "Nhẹ nhàng", icon: "🌱", days: 45, desc: "Ít bài mỗi ngày, hợp khi bận rộn" },
    chuan: { name: "Tiêu chuẩn", icon: "🎯", days: 30, desc: "1 tháng xong 1 trình độ (khuyên dùng)" },
    nhanh: { name: "Tăng tốc", icon: "🚀", days: 20, desc: "Học nhiều mỗi ngày, về đích sớm" },
  };
  const PASS = 0.6;      // điểm tối thiểu để qua bài ngữ pháp / đọc
  const EXAM_PASS = 0.7; // điểm tối thiểu cho bài kiểm tra tuần / thi cuối khóa
  const TASK_ICON = { words: "🃏", grammar: "📘", reading: "📖", listen: "🎧", talk: "💬", speak: "🎤", review: "✅", check: "📝", final: "🏆", aptis: "🏅" };
  let APTIS = null; // module Luyện thi Aptis (gán ở cuối file)
  const WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

  const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return dateKey(d); };
  const diffDays = (a, b) => Math.round((parseKey(b) - parseKey(a)) / DAY);
  const fmtDate = (k) => { const d = parseKey(k); return `${WEEKDAYS[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}`; };

  // Chia toàn bộ nội dung của một trình độ thành các ngày học
  const planCache = {};
  function buildPlan(level, pace, aptis = false) {
    aptis = !!(aptis && APTIS);
    const cacheKey = `${level}:${pace}:${aptis}`;
    if (planCache[cacheKey]) return planCache[cacheKey];
    const N = PACES[pace].days;
    const words = VOCAB.filter((w) => w.level === level);
    const lessons = [...TENSES.filter((t) => t.level === level), ...GRAMMAR.filter((g) => g.level === level)];
    const readings = READING.filter((r) => r.level === level);
    const listen = LISTENING.filter((x) => x.level === level);
    const phrases = PHRASES.filter((x) => x.level === level);
    const talks = LISTEN_TALKS.filter((x) => x.level === level);

    // Bài chính: ngữ pháp, xen bài đọc rải đều ở giữa
    const main = lessons.map((g) => ({ type: "grammar", ref: g }));
    readings.forEach((r, i) => main.splice(Math.round(((i + 1) * lessons.length) / (readings.length + 1)) + i, 0, { type: "reading", ref: r }));

    const isCheck = (d) => d % 7 === 0 && d < N;
    const days = Array.from({ length: N }, (_, i) => ({ day: i + 1, tasks: [], main: [] }));
    const slots = days.filter((d) => d.day < N && !isCheck(d.day));
    main.forEach((m, k) => slots[Math.floor((k * slots.length) / main.length)].main.push(m));

    const wordDays = N - 1;
    const soFar = [], lessonsSoFar = [];
    let skill = 0, li = 0, pi = 0, ai = 0, ti = 0, lk = 0;
    for (const d of days) {
      const t = d.tasks, k = `d${d.day}:`;
      if (d.day === N) {
        t.push({ key: `${k}final`, type: "final", title: `Bài thi cuối khóa ${level}`, sub: "30 câu: từ vựng, ngữ pháp và câu hỏi tổng hợp · cần đạt 70%", min: 25, words, lessons, level });
        continue;
      }
      const chunk = words.slice(Math.floor(((d.day - 1) * words.length) / wordDays), Math.floor((d.day * words.length) / wordDays));
      soFar.push(...chunk);
      t.push({ key: `${k}words`, type: "words", title: `Học ${chunk.length} từ mới`, sub: `${[...new Set(chunk.map((w) => w.topic))].join(", ")} · kèm ôn từ cũ đến hạn`, min: Math.round(chunk.length * 0.8) + 5, words: chunk });
      if (isCheck(d.day)) {
        t.push({ key: `${k}check`, type: "check", title: `Kiểm tra tuần ${d.day / 7}`, sub: "20 câu ôn lại từ vựng và ngữ pháp đã học · cần đạt 70%", min: 15, words: soFar.slice(), lessons: lessonsSoFar.slice() });
        continue;
      }
      for (const m of d.main) {
        if (m.type === "grammar") {
          lessonsSoFar.push(m.ref);
          t.push({ key: k + m.ref.id, type: "grammar", title: `${m.ref.tense ? "Thì" : "Ngữ pháp"}: ${m.ref.vi || m.ref.title}`, sub: "Học cấu trúc, rồi làm bài luyện tập · cần đạt 60%", min: 12, ref: m.ref });
        } else {
          t.push({ key: k + m.ref.id, type: "reading", title: `Đọc hiểu: ${m.ref.title}`, sub: `Đọc bài và trả lời ${m.ref.questions.length} câu hỏi · cần đạt 60%`, min: 12, ref: m.ref });
        }
      }
      if (!d.main.length && pace !== "nhe")
        t.push({ key: `${k}review`, type: "review", title: "Ôn tập từ vựng", sub: "10 câu trắc nghiệm về các từ đã học", min: 8, words: soFar.slice() });
      // Kỹ năng: xen kẽ nghe và nói
      if (skill++ % 2 === 0) {
        if (talks.length && lk++ % 2 === 1) {
          const talk = talks[ti++ % talks.length];
          t.push({ key: `${k}listen`, type: "talk", title: `Nghe hiểu: ${talk.title}`, sub: `${talk.lines.length > 1 ? "Hội thoại" : "Bài nói"} · ${talk.questions.length} câu hỏi`, min: 6, talk });
        } else {
          const items = [0, 1, 2, 3, 4].map((j) => listen[(li + j) % listen.length]); li += 5;
          t.push({ key: `${k}listen`, type: "listen", title: "Nghe & chép chính tả", sub: "5 câu · nghe rồi gõ lại", min: 7, items });
        }
      } else {
        const items = [0, 1, 2].map((j) => phrases[(pi + j) % phrases.length]); pi += 3;
        t.push({ key: `${k}speak`, type: "speak", title: "Luyện nói", sub: items.map((p) => p.situation).join(" · "), min: 6, items });
      }
      // Luyện thi Aptis: mỗi ngày một dạng bài, xoay vòng đủ 5 kỹ năng
      if (aptis) {
        const a = APTIS.planTask(level, ai++);
        t.push({ key: `${k}aptis`, type: "aptis", title: a.title, sub: a.sub, min: a.min, testId: a.testId, pid: a.pid });
      }
    }
    days.forEach((d) => delete d.main);
    return (planCache[cacheKey] = days);
  }
  const dayMinutes = (tasks) => tasks.reduce((a, t) => a + t.min, 0);
  const avgMinutes = (level, pace, aptis) => { const days = buildPlan(level, pace, aptis); return Math.round(days.reduce((a, d) => a + dayMinutes(d.tasks), 0) / days.length); };

  function taskDone(t) {
    if (t.type === "words") return t.words.every((w) => state.cards[w.id]);
    if (t.type === "grammar" || t.type === "reading") return (state.done[t.ref.id] || 0) >= PASS;
    return !!(state.plan && state.plan.tasks[t.key]);
  }

  // Tình hình lộ trình hôm nay
  function planInfo() {
    const p = state.plan;
    if (!p) return null;
    const days = buildPlan(p.level, p.pace, p.aptis);
    const N = days.length;
    const idx = diffDays(p.start, today()) + 1; // hôm nay là ngày thứ mấy
    const all = days.flatMap((d) => d.tasks);
    const doneN = all.filter(taskDone).length;
    const past = days.filter((d) => d.day < idx);
    const debt = past.flatMap((d) => d.tasks.filter((t) => !taskDone(t)).map((t) => ({ t, day: d.day })));
    const behind = past.filter((d) => d.tasks.some((t) => !taskDone(t))).length;
    const todayTasks = idx >= 1 && idx <= N ? days[idx - 1].tasks : [];
    const todayLeft = todayTasks.filter((t) => !taskDone(t));
    let ahead = 0;
    if (!debt.length && !todayLeft.length) for (let d = idx + 1; d <= N && days[d - 1].tasks.every(taskDone); d++) ahead++;
    const expected = past.reduce((a, d) => a + d.tasks.length, 0);
    return {
      p, days, N, idx, all, doneN, debt, behind, todayTasks, todayLeft, ahead, expected,
      finished: all.every(taskDone),
      end: addDays(p.start, N - 1),
      minutesLeft: dayMinutes([...debt.map((x) => x.t), ...todayLeft]),
    };
  }

  function planStatus(I) {
    if (I.finished) return { cls: "ok", text: `🏆 Bạn đã hoàn thành lộ trình ${I.p.level}!` };
    if (I.idx > I.N) return { cls: "warn", text: `⏰ Đã quá ngày về đích ${I.idx - I.N} ngày. Còn ${I.debt.length} bài (~${I.minutesLeft} phút) cần hoàn thành.` };
    if (I.behind) return { cls: "warn", text: `⚠️ Bạn đang chậm ${I.behind} ngày, nợ ${I.debt.length} bài. Hôm nay học bù để kịp về đích ${fmtDate(I.end)} nhé!` };
    if (I.ahead) return { cls: "ok", text: `🚀 Tuyệt vời! Bạn đang vượt tiến độ ${I.ahead} ngày.` };
    if (!I.todayLeft.length) return { cls: "ok", text: "✅ Đã xong bài hôm nay. Bạn đang đúng tiến độ!" };
    return { cls: "info", text: `📌 Hôm nay còn ${I.todayLeft.length} bài (~${I.minutesLeft} phút). Bạn đang đúng tiến độ.` };
  }

  function taskHTML(t, day, isDebt) {
    const done = taskDone(t);
    return `
      <div class="card task ${done ? "done" : ""} ${isDebt ? "debt" : ""}" data-task="${esc(t.key)}" role="button" tabindex="0">
        <span class="tico">${done ? "✔" : TASK_ICON[t.type]}</span>
        <div class="task-body"><b>${esc(t.title)}</b><div class="hint">${esc(t.sub)}</div></div>
        <span class="tag">${day ? `Ngày ${day} · ` : ""}~${t.min}′</span>
      </div>`;
  }

  // Thẻ lộ trình trên trang chủ
  function planCard() {
    const I = planInfo();
    if (!I) return `
      <a class="card action notice" href="#plan">
        <span class="ico c3">🗺️</span>
        <div><b>Tạo lộ trình học mỗi ngày</b><p class="hint">Chọn trình độ và số phút mỗi ngày. App giao bài cụ thể từng ngày, bỏ lỡ hôm nào sẽ phải học bù.</p></div>
      </a>`;
    const st = planStatus(I);
    const pct = Math.round((I.doneN / I.all.length) * 100);
    return `
      <a class="card plan-cta" href="#plan">
        <div class="row" style="justify-content:space-between">
          <b>🗺️ Lộ trình ${I.p.level} · Ngày ${Math.min(Math.max(I.idx, 1), I.N)}/${I.N}</b>
          <span class="tag">${pct}%</span>
        </div>
        <div class="progress" style="margin:8px 0"><div style="width:${pct}%"></div></div>
        <div class="status ${st.cls}">${st.text}</div>
      </a>`;
  }

  function planSetup(sel = {}) {
    const level = sel.level || (state.placement && state.placement.level) || state.level;
    const pace = sel.pace || "chuan";
    const aptis = !!APTIS && (sel.aptis !== undefined ? sel.aptis : level !== "A2");
    const c = (arr) => arr.filter((x) => x.level === level).length;
    const days = buildPlan(level, pace, aptis);
    html(`
      <h1>🗺️ Tạo lộ trình học</h1>
      <p class="sub">Chọn trình độ và tốc độ. Mỗi ngày app giao bài cụ thể kèm số phút ước tính. Hôm nào bỏ lỡ, bài đó chuyển thành <b>bài học bù</b> vào hôm sau, để bạn vẫn về đích đúng hạn.</p>

      <h2>1. Trình độ muốn hoàn thành</h2>
      <div class="chips">${LEVELS.map((l) => `<button class="chip ${l === level ? "active" : ""}" data-level="${l}">${l} · ${LEVEL_NAMES[l]}</button>`).join("")}</div>
      <p class="hint">${state.placement ? `Bài kiểm tra xếp trình độ gợi ý cho bạn: <b>${state.placement.level}</b>.` : `Chưa biết nên chọn trình độ nào? <a href="#placement">Làm bài kiểm tra xếp trình độ</a>.`}</p>
      <div class="card hint" style="margin-top:0">Lộ trình <b>${level}</b> gồm: ${c(VOCAB)} từ vựng · ${c(TENSES) + c(GRAMMAR)} bài ngữ pháp${c(TENSES) ? ` (có ${c(TENSES)} thì)` : ""} · ${c(READING)} bài đọc · nghe & nói mỗi ngày · kiểm tra hằng tuần · thi cuối khóa.</div>

      <h2>2. Tốc độ học</h2>
      <div class="grid-3">${Object.entries(PACES).map(([k, v]) => `
        <div class="card pace-opt ${k === pace ? "active" : ""}" data-pace="${k}" role="button" tabindex="0">
          <div style="font-size:1.6rem">${v.icon}</div>
          <b>${v.name}</b>
          <div class="pace-num">~${avgMinutes(level, k, aptis)} phút/ngày</div>
          <div class="hint">${v.days} ngày · ${v.desc}</div>
          <div class="hint">Về đích: <b>${fmtDate(addDays(today(), v.days - 1))}</b></div>
        </div>`).join("")}</div>

      ${APTIS ? `
      <h2>3. Kèm luyện thi Aptis?</h2>
      <div class="grid-2">
        <div class="card pace-opt ${aptis ? "active" : ""}" data-aptis="1" role="button" tabindex="0">
          <div style="font-size:1.6rem">🏅</div><b>Có – mỗi ngày 1 dạng bài Aptis</b>
          <div class="hint">Thêm ~7 phút/ngày. Xoay vòng đủ 18 dạng bài của 5 kỹ năng, đề hợp trình độ ${level}${level === "A2" ? "" : " (khuyên dùng)"}.</div>
        </div>
        <div class="card pace-opt ${!aptis ? "active" : ""}" data-aptis="0" role="button" tabindex="0">
          <div style="font-size:1.6rem">📘</div><b>Không – chỉ học nền tảng</b>
          <div class="hint">Từ vựng, ngữ pháp, đọc, nghe, nói. Bạn vẫn có thể vào mục Luyện thi Aptis bất cứ lúc nào.</div>
        </div>
      </div>` : ""}

      <h2>${APTIS ? 4 : 3}. Xem trước 3 ngày đầu</h2>
      ${days.slice(0, 3).map((d) => `
        <div class="card">
          <div class="row" style="justify-content:space-between"><b>Ngày ${d.day} · ${fmtDate(addDays(today(), d.day - 1))}</b><span class="tag">~${dayMinutes(d.tasks)} phút</span></div>
          <ul class="notes" style="margin:8px 0 0">${d.tasks.map((t) => `<li>${TASK_ICON[t.type]} ${esc(t.title)}</li>`).join("")}</ul>
        </div>`).join("")}

      <div class="card" style="text-align:center">
        <button class="btn" id="startplan">🚀 Bắt đầu lộ trình ${level} từ hôm nay</button>
        <p class="hint" style="margin-bottom:0">Giờ nhắc học mỗi ngày: <b>${esc(state.reminder.time)}</b> · <a href="#reminder">đổi giờ / thêm vào lịch</a></p>
      </div>
      <p class="hint">Hoàn thành lộ trình nghĩa là bạn đã học hết nội dung ${level} trong app và vượt qua bài thi cuối khóa. Đây là mục tiêu luyện tập, không thay cho chứng chỉ chính thức.</p>`);
    $view.querySelectorAll("[data-level]").forEach((b) => (b.onclick = () => planSetup({ level: b.dataset.level, pace, aptis: sel.aptis })));
    $view.querySelectorAll("[data-pace]").forEach((b) => (b.onclick = () => planSetup({ level, pace: b.dataset.pace, aptis })));
    $view.querySelectorAll("[data-aptis]").forEach((b) => (b.onclick = () => planSetup({ level, pace, aptis: b.dataset.aptis === "1" })));
    on("startplan", () => {
      state.plan = { level, pace, aptis, start: today(), tasks: {}, shifted: 0 };
      state.level = level;
      save();
      document.querySelectorAll(".level-picker button").forEach((b) => b.classList.toggle("active", b.dataset.level === level));
      planView();
    });
  }

  function planView(selDay) {
    const I = planInfo();
    if (!I) return planSetup();
    const { p, days, N, idx } = I;
    const cur = Math.min(Math.max(idx, 1), N);
    const sel = selDay || cur;
    const st = planStatus(I);
    const pct = Math.round((I.doneN / I.all.length) * 100);
    const expPct = Math.round((Math.min(I.expected, I.all.length) / I.all.length) * 100);
    const next = LEVELS[LEVELS.indexOf(p.level) + 1];

    const dayClass = (d) => {
      const doneCount = d.tasks.filter(taskDone).length;
      if (doneCount === d.tasks.length) return "done";
      if (d.day < idx) return "missed";
      return doneCount ? "partial" : "";
    };
    const selDayObj = days[sel - 1];

    html(`
      <div class="card hero">
        <div>
          <p>🗺️ Lộ trình ${p.level} · ${PACES[p.pace].icon} ${PACES[p.pace].name}${p.aptis ? " · 🏅 kèm Aptis" : ""}</p>
          <h1 style="margin:4px 0">${I.finished ? "Hoàn thành!" : idx > N ? "Đã quá hạn" : `Ngày ${cur}/${N}`}</h1>
          <p>Bắt đầu ${fmtDate(p.start)} · Về đích ${fmtDate(I.end)}${p.shifted ? ` (đã lùi ${p.shifted} ngày)` : ""}</p>
        </div>
        <div class="ring" style="--p:${pct}"><div>${pct}%<small>hoàn thành</small></div></div>
      </div>

      <div class="status ${st.cls}">${st.text}</div>

      <div class="card bars">
        <div class="row" style="justify-content:space-between"><span>Tiến độ của bạn</span><b>${I.doneN}/${I.all.length} bài · ${pct}%</b></div>
        <div class="progress"><div style="width:${pct}%"></div></div>
        <div class="row" style="justify-content:space-between"><span class="hint">Kế hoạch đến hết hôm qua</span><span class="hint">${Math.min(I.expected, I.all.length)} bài · ${expPct}%</span></div>
        <div class="progress plan-exp"><div style="width:${expPct}%"></div></div>
      </div>

      ${I.finished ? `
        <div class="card cert">
          <div style="font-size:3rem">🏆</div>
          <h2 style="margin:6px 0">Chứng nhận hoàn thành lộ trình ${p.level}</h2>
          <p>Bạn đã học xong ${days.flatMap((d) => d.tasks).filter((t) => t.type === "words").reduce((a, t) => a + t.words.length, 0)} từ vựng, toàn bộ ngữ pháp và vượt qua bài thi cuối khóa ${p.level}.</p>
          <div class="row" style="justify-content:center">
            ${next ? `<button class="btn" id="nextlvl">Bắt đầu lộ trình ${next} →</button>` : `<span class="tag">Bạn đã đi hết lộ trình C1 🎉</span>`}
          </div>
        </div>` : ""}

      ${I.debt.length ? `
        <h2>📌 Bài học bù <span class="hint">(${I.debt.length} bài · ~${dayMinutes(I.debt.map((x) => x.t))} phút)</span></h2>
        <p class="hint">Đây là những bài của các ngày trước bạn chưa hoàn thành. Làm hết để theo kịp lộ trình.</p>
        ${I.debt.map((x) => taskHTML(x.t, x.day, true)).join("")}` : ""}

      ${sel === cur && idx <= N ? `
        <h2>📅 Hôm nay · Ngày ${cur} <span class="hint">(${fmtDate(today())} · ~${dayMinutes(I.todayTasks)} phút)</span></h2>
        ${I.todayTasks.map((t) => taskHTML(t)).join("")}
        ${!I.todayLeft.length && !I.debt.length && cur < N ? `
          <div class="card" style="text-align:center">
            <p style="margin-top:0">🎉 <b>Xong bài hôm nay!</b> Còn sức thì học trước bài ngày mai để có “ngày dự phòng”.</p>
            <button class="btn secondary" id="ahead">Học trước Ngày ${cur + 1} →</button>
          </div>` : ""}`
      : `
        <h2>📅 Ngày ${sel} <span class="hint">(${fmtDate(addDays(p.start, sel - 1))} · ~${dayMinutes(selDayObj.tasks)} phút)</span></h2>
        ${sel > idx ? `<p class="hint">Bài của ngày sau — bạn có thể học trước.</p>` : ""}
        ${selDayObj.tasks.map((t) => taskHTML(t)).join("")}
        ${idx <= N ? `<p><a href="#" id="backtoday">← Về bài hôm nay</a></p>` : ""}`}

      <h2>🗓️ Lịch học</h2>
      <div class="card">
        <div class="cal">${days.map((d) => {
          const exam = d.tasks.some((t) => t.type === "check" || t.type === "final");
          return `<button class="${dayClass(d)} ${d.day === idx ? "today" : ""} ${d.day === sel ? "sel" : ""}" data-day="${d.day}" title="${esc(fmtDate(addDays(p.start, d.day - 1)))}">${d.day}${exam ? "★" : ""}<small>${parseKey(addDays(p.start, d.day - 1)).getDate()}/${parseKey(addDays(p.start, d.day - 1)).getMonth() + 1}</small></button>`;
        }).join("")}</div>
        <p class="hint legend-row"><span class="dot done"></span>Xong <span class="dot partial"></span>Đang làm <span class="dot missed"></span>Bỏ lỡ (cần học bù) <span class="dot"></span>Chưa tới · ★ Ngày kiểm tra</p>
      </div>

      <details class="card">
        <summary><b>ℹ️ Lộ trình hoạt động thế nào?</b></summary>
        <ul class="notes">
          <li>Mỗi ngày có từ mới, một bài ngữ pháp hoặc đọc hiểu (hoặc ôn tập), và luyện nghe hoặc nói${p.aptis ? ", cộng một dạng bài thi Aptis (xoay vòng đủ 18 dạng của 5 kỹ năng)" : ""}. Tổng khoảng ${avgMinutes(p.level, p.pace, p.aptis)} phút.</li>
          <li>Bài ngữ pháp và đọc hiểu cần đạt <b>60%</b>; bài kiểm tra tuần và thi cuối khóa cần đạt <b>70%</b>. Chưa đạt thì làm lại.</li>
          <li>Hôm nào chưa xong, bài sẽ nằm trong <b>Bài học bù</b>. Hôm sau học cả bài bù lẫn bài mới để không bị trễ ngày về đích.</li>
          <li>Học xong sớm? Bạn có thể học trước bài ngày mai.</li>
          <li>Bận quá nhiều ngày, không bù kịp? Dùng nút <b>Lùi lộ trình</b>: lộ trình bắt đầu lại từ ngày đầu tiên bạn còn nợ bài, ngày về đích lùi theo.</li>
        </ul>
      </details>

      <div class="row">
        ${I.behind && !I.finished ? `<button class="btn secondary small" id="shift">⏪ Lùi lộ trình</button>` : ""}
        ${APTIS && !I.finished ? `<button class="btn secondary small" id="toggleaptis">${p.aptis ? "Bỏ luyện thi Aptis" : "🏅 Thêm luyện thi Aptis mỗi ngày"}</button>` : ""}
        <button class="btn secondary small" id="newplan">🔄 Đổi lộ trình</button>
      </div>`);

    const all = days.flatMap((d) => d.tasks);
    $view.querySelectorAll("[data-task]").forEach((el) => {
      const go = () => startTask(all.find((t) => t.key === el.dataset.task));
      el.onclick = go;
      el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } };
    });
    $view.querySelectorAll("[data-day]").forEach((b) => (b.onclick = () => planView(Number(b.dataset.day))));
    on("ahead", () => planView(cur + 1));
    on("backtoday", (e) => { e.preventDefault(); planView(); });
    on("nextlvl", () => {
      state.planHistory.push({ level: p.level, pace: p.pace, start: p.start, finished: today() });
      state.plan = null;
      save();
      planSetup({ level: next, pace: p.pace, aptis: !!p.aptis });
    });
    on("shift", () => {
      const first = days.find((d) => d.day < idx && d.tasks.some((t) => !taskDone(t))).day;
      const newStart = addDays(today(), -(first - 1));
      const by = diffDays(p.start, newStart);
      if (!confirm(`Lùi lộ trình ${by} ngày?\n\nHôm nay sẽ là Ngày ${first}, ngày về đích mới là ${fmtDate(addDays(newStart, N - 1))}.`)) return;
      p.start = newStart;
      p.shifted = (p.shifted || 0) + by;
      save();
      planView();
    });
    on("toggleaptis", () => {
      if (p.aptis) {
        if (!confirm("Bỏ bài luyện thi Aptis khỏi lộ trình? Điểm và thống kê Aptis của bạn vẫn được giữ.")) return;
        p.aptis = false;
      } else {
        p.aptis = true;
        // Bài Aptis của những ngày đã qua không tính là nợ
        buildPlan(p.level, p.pace, true).filter((d) => d.day < idx).forEach((d) => d.tasks.forEach((t) => { if (t.type === "aptis" && !p.tasks[t.key]) p.tasks[t.key] = "skip"; }));
      }
      save();
      planView();
    });
    on("newplan", () => {
      if (!confirm("Hủy lộ trình hiện tại để tạo lộ trình mới?\n\nTừ vựng và bài học đã làm vẫn được giữ lại.")) return;
      state.plan = null;
      save();
      planSetup({ level: p.level, pace: p.pace, aptis: !!p.aptis });
    });
  }

  // Báo hoàn thành một nhiệm vụ và gợi ý bài tiếp theo
  function taskComplete(t) {
    const I = planInfo();
    const nextTask = I && [...I.debt.map((x) => x.t), ...I.todayLeft][0];
    html(`
      <div class="card" style="text-align:center">
        <div style="font-size:3rem">✅</div>
        <h1>Hoàn thành: ${esc(t.title)}</h1>
        <p class="hint">${nextTask ? `Hôm nay còn ${I.debt.length + I.todayLeft.length} bài (~${I.minutesLeft} phút).` : "Bạn đã xong hết bài hôm nay! 🎉"}</p>
        <div class="row" style="justify-content:center">
          ${nextTask ? `<button class="btn" id="nexttask">Bài tiếp theo: ${esc(nextTask.title)} →</button>` : ""}
          <a class="btn secondary" href="#plan">📅 Về lộ trình</a>
        </div>
      </div>`);
    on("nexttask", () => startTask(nextTask));
  }

  function startTask(t) {
    if (!t || !state.plan) return planView();
    const back = "#plan";
    const mark = () => { if (state.plan) { state.plan.tasks[t.key] = today(); save(); } };
    const levelWords = VOCAB.filter((w) => w.level === state.plan.level);
    switch (t.type) {
      case "words": {
        const fresh = t.words.filter(isNew);
        const reviews = shuffle(levelWords.filter((w) => !isNew(w) && cardState(w.id).due <= Date.now() && !t.words.includes(w))).slice(0, 20);
        const queue = fresh.length || reviews.length ? [...reviews, ...shuffle(fresh)] : shuffle(t.words);
        return runFlash({
          title: `🃏 ${t.title}`,
          sub: fresh.length || reviews.length
            ? `${fresh.length} từ mới${reviews.length ? ` + ${reviews.length} từ cũ đến hạn ôn` : ""}. Nhìn từ, tự nhớ nghĩa, rồi chạm vào thẻ để kiểm tra.`
            : "Bạn đã học các từ này rồi. Ôn lại một lượt nhé!",
          queue, back,
          onEnd: () => taskComplete(t),
        });
      }
      case "grammar": return grammarLesson(t.ref, back);
      case "reading": return readingLesson(t.ref, back);
      case "aptis":
        if (!APTIS) return planView();
        return APTIS.startFromPlan({ testId: t.testId, pid: t.pid, back, onDone: mark });
      case "listen": return runListening(t.items, { title: `🎧 ${t.title}`, back, onFinish: mark });
      case "talk": return runTalk(t.talk, { back, onFinish: mark });
      case "speak": return speakingList(t.items, { title: `🎤 ${t.title}`, back, onDone: () => { mark(); taskComplete(t); } });
      case "review": return runQuiz({
        title: `✅ ${t.title}`,
        questions: vocabQuestions(t.words, 10, levelWords),
        onAnswer: (q, ok) => { if (ok) grade(q.word.id, true, false); },
        onFinish: (score) => { mark(); addXP(Math.round(score * 20)); },
        again: () => startTask(t),
        back,
      });
      case "check":
      case "final": {
        const final = t.type === "final";
        const nGrammar = Math.min(final ? 10 : 8, t.lessons.reduce((a, g) => a + g.questions.length, 0));
        const extra = final ? shuffle(PLACEMENT.filter((q) => q.level === t.level)).slice(0, 5).map((q) => ({ prompt: esc(q.q), options: q.options, answer: q.answer })) : [];
        const nVocab = (final ? 30 : 20) - nGrammar - extra.length;
        const questions = shuffle([...vocabQuestions(t.words, nVocab, levelWords), ...grammarQuestions(t.lessons, nGrammar), ...extra]);
        return runQuiz({
          title: `${final ? "🏆" : "📝"} ${t.title}`,
          intro: `<b>${questions.length} câu</b> · cần đúng ít nhất <b>${Math.ceil(questions.length * EXAM_PASS)} câu (70%)</b> để qua. Bình tĩnh làm nhé!`,
          questions,
          onAnswer: (q, ok) => { if (ok && q.word) grade(q.word.id, true, false); },
          onFinish: (score) => { if (score >= EXAM_PASS) mark(); addXP(Math.round(score * (final ? 50 : 30))); },
          again: () => startTask(t),
          back,
          resultNote: (score) => score >= EXAM_PASS
            ? `<div class="status ok">🎉 Đạt! ${final ? `Bạn đã vượt qua bài thi cuối khóa ${t.level}.` : "Bạn đã qua bài kiểm tra tuần."}</div>`
            : `<div class="status warn">Chưa đạt 70%. Hãy ôn lại từ vựng và ngữ pháp rồi làm lại — bài này vẫn nằm trong lộ trình cho đến khi bạn qua.</div>`,
        });
      }
    }
    return planView();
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
    const endDate = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Number(hh), Number(mm) + (state.plan ? avgMinutes(state.plan.level, state.plan.pace, state.plan.aptis) : 15));
    const end = `${dateKey(endDate).replace(/-/g, "")}T${String(endDate.getHours()).padStart(2, "0")}${String(endDate.getMinutes()).padStart(2, "0")}00`;
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const url = location.href.split("#")[0];
    const mins = state.plan ? avgMinutes(state.plan.level, state.plan.pace, state.plan.aptis) : 15;
    // Giờ "floating" (không kèm múi giờ) = theo giờ địa phương của thiết bị
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//EnglishEasy//Reminder//VI", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:englisheasy-daily-${stamp}@englisheasy`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      "RRULE:FREQ=DAILY",
      `SUMMARY:📗 Học tiếng Anh ${mins} phút`,
      `DESCRIPTION:Mở EnglishEasy${state.plan ? " → Lộ trình\\, làm bài hôm nay và bài học bù (nếu có)" : " và học từ vựng\\, ngữ pháp\\, nghe hoặc nói"}: ${url}`,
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
    const I = planInfo();
    const left = I && !I.finished ? I.debt.length + I.todayLeft.length : 0;
    const need = I && !I.finished ? left > 0 : todayXP() === 0;
    if (due && r.lastNotified !== today() && need) {
      r.lastNotified = today();
      save();
      const body = left
        ? `Lộ trình ${I.p.level}: hôm nay còn ${left} bài (~${I.minutesLeft} phút)${I.debt.length ? `, gồm ${I.debt.length} bài học bù` : ""}. Vào học ngay nhé!`
        : `Từ của ngày: ${wordOfDay().word} – ${wordOfDay().vi}. Học 15 phút nhé!`;
      const n = new Notification("📗 Đến giờ học tiếng Anh rồi!", { body });
      n.onclick = () => { window.focus(); location.hash = left ? "plan" : "flashcards"; };
    }
  }
  setInterval(checkReminder, 30 * 1000);

  // ---------- Bài ngữ pháp & đọc ----------
  function badge(id) {
    const s = state.done[id];
    if (s === undefined) return `<span class="tag">mới</span>`;
    return `<span class="tag">${s >= 0.6 ? "✔" : "↻"} ${Math.round(s * 100)}%</span>`;
  }

  // Bảng cấu trúc của một bài ngữ pháp
  function structureRows(g) {
    return g.structure || GRAMMAR_STRUCTURE[g.id] || [];
  }
  function structureHTML(g) {
    return structureRows(g).map((r) => `
      <div class="srow">
        <div class="slabel">${esc(r.label)}</div>
        <div class="sform">${esc(r.form)}</div>
        <div class="sex">${enHTML(r.example)}</div>
        <div class="svi">${viHTML(r.vi, r.example)}</div>
      </div>`).join("");
  }

  function grammarLesson(g, back = "#grammar") {
    const uses = g.uses || [];
    const signals = g.signals ? g.signals.split(",").map((x) => x.trim()).filter(Boolean) : [];
    html(`
      <a href="${back}" class="hint">← Quay lại ${back === "#plan" ? "Lộ trình" : "Ngữ pháp"}</a>
      <h1>${esc(g.vi || g.title)}</h1>
      <p class="sub">${g.vi ? `${esc(g.title)} · ` : ""}<span class="tag">${g.level}</span> ${g.tense ? `<span class="tag">Thì ${g.tense}/12</span>` : ""}</p>

      <div class="card"><div class="explain" style="margin:0">💡 ${esc(g.explain)}</div></div>

      <h2>📐 Cấu trúc</h2>
      <div class="card">${structureHTML(g)}
        <p class="hint legend">Ký hiệu: <b>S</b> = chủ ngữ · <b>V</b> = động từ nguyên mẫu · <b>V(s/es)</b> = động từ thêm s/es ·
        <b>V2/ed</b> = động từ quá khứ · <b>V3/ed</b> = quá khứ phân từ · <b>V-ing</b> = động từ thêm -ing · <b>O</b> = tân ngữ · <b>N</b> = danh từ</p>
      </div>

      ${uses.length ? `<h2>🎯 Cách dùng</h2>
      <div class="card">${uses.map((u, i) => `
        <div class="use"><b>${i + 1}. ${esc(u.use)}</b>
          <div>${enHTML(u.example)}</div><div class="svi">${viHTML(u.vi, u.example)}</div></div>`).join("")}</div>` : ""}

      ${!uses.length && g.pattern ? `<h2>✏️ Ví dụ</h2><div class="card">${enHTML(g.pattern)}</div>` : ""}

      ${signals.length ? `<h2>🔎 Dấu hiệu nhận biết</h2>
      <div class="card"><div class="chips" style="margin:0">${signals.map((x) => `<span class="chip">${enHTML(x)}</span>`).join("")}</div></div>` : ""}

      ${g.notes && g.notes.length ? `<h2>⚠️ Lưu ý</h2>
      <div class="card"><ul class="notes">${g.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>` : ""}

      ${g.mistakes && g.mistakes.length ? `<h2>❌ Lỗi sai thường gặp</h2>
      <div class="card">${g.mistakes.map((m) => `
        <div class="mistake">
          <div>✘ <span class="wrong-s">${esc(m.wrong)}</span></div>
          <div>✔ <span class="right-s">${enHTML(m.right)}</span></div>
          <div class="hint">${esc(m.why)}</div>
        </div>`).join("")}</div>` : ""}

      <div class="card" style="text-align:center">
        <p style="margin-top:0">Đã nắm được cấu trúc? Hãy làm bài để ghi nhớ nhé!</p>
        <button class="btn" id="practice">✍️ Bắt đầu luyện tập (${g.questions.length} câu) →</button>
      </div>`);
    on("practice", () => grammarPractice(g, back));
  }

  function grammarPractice(g, back = "#grammar") {
    runQuiz({
      title: `Luyện tập: ${g.vi || g.title}`,
      intro: `<details><summary><b>📐 Xem lại cấu trúc</b></summary>${structureHTML(g)}</details>`,
      keepIntro: true,
      questions: shuffle(g.questions).map((q) => grammarQ(q, g)),
      onFinish: (score) => { markDone(g.id, score); addXP(Math.round(score * 15)); },
      again: () => grammarPractice(g, back),
      back,
    });
  }

  function readingLesson(r, back = "#reading") {
    runQuiz({
      title: r.title,
      intro: `<div class="row" style="margin-bottom:10px"><button class="btn secondary small" id="readall">🔊 Nghe cả bài</button></div><div class="passage">${enHTML(r.text)}</div><p class="hint" style="margin-bottom:0">💡 Chạm vào từ bất kỳ để xem nghĩa; bấm "Dịch cả câu" để hiểu cả câu.</p>`,
      keepIntro: true,
      questions: r.questions.map((q) => ({ prompt: enHTML(q.q), options: q.options, answer: q.answer, why: q.why })),
      onFinish: (score) => { markDone(r.id, score); addXP(Math.round(score * 15)); },
      again: () => readingLesson(r, back),
      back,
      afterRender: () => {
        on("readall", () => speak(r.text));
      },
    });
  }

  // Bộ máy trắc nghiệm dùng chung
  function runQuiz({ title, intro = "", keepIntro = false, questions, onAnswer, onFinish, again, back, afterRender, resultNote }) {
    let i = 0, correct = 0;
    function render() {
      if (i >= questions.length) {
        const score = correct / questions.length;
        onFinish && onFinish(score);
        html(resultCard(title, correct, questions.length, back) + (resultNote ? resultNote(score) : ""));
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
        const rows = !ok && q.lesson ? structureRows(q.lesson) : [];
        document.getElementById("fb").innerHTML = `
          <div class="${ok ? "ok" : "no"}">${ok ? "✔ Đúng rồi!" : `✘ Chưa đúng. Đáp án: <b>${esc(q.options[q.answer])}</b>`}</div>
          ${q.full ? `<div class="fullsent">✅ ${enHTML(q.full)} <button class="btn secondary small" id="sayfull">🔊</button></div>` : ""}
          ${q.why ? `<div class="why"><b>💡 Giải thích:</b> ${esc(q.why)}</div>` : ""}
          ${rows.length ? `<details class="recap"><summary>📐 Xem lại cấu trúc: ${esc(q.lesson.vi || q.lesson.title)}</summary>${structureHTML(q.lesson)}</details>` : ""}
          <p><button class="btn" id="next">${i + 1 < questions.length ? "Câu tiếp →" : "Xem kết quả"}</button></p>`;
        on("sayfull", () => speak(q.full));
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
          <a class="btn secondary" href="${back || "#home"}">${back === "#plan" ? "📅 Về lộ trình" : back ? "Bài khác" : "Về trang chủ"}</a>
        </div>
      </div>`;
  }

  // So sánh câu đúng với câu người học gõ/nói (căn chỉnh theo dãy con chung dài nhất)
  // ---------- Chạm để dịch (song ngữ) ----------
  // Tiếng Anh → tiếng Việt: tra từ điển có sẵn trong ứng dụng trước, không có thì dịch tự động (cần mạng).
  // Tiếng Việt → tiếng Anh: dùng câu tiếng Anh gốc đi kèm (nếu có), không thì dịch tự động.
  const TR_KEY = "englisheasy:tr";
  let trCache = {};
  try { trCache = JSON.parse(localStorage.getItem(TR_KEY)) || {}; } catch { trCache = {}; }
  const VOCAB_BY_WORD = new Map(VOCAB.map((v) => [v.word.toLowerCase(), v]));
  const MULTI = VOCAB.filter((v) => v.word.includes(" ")).map((v) => ({
    v, tokens: v.word.toLowerCase().split(" "),
    re: new RegExp(`\\b${v.word.split(" ").map((p) => p.replace(/[ey]$/, "") + "\\w*").join("\\s+")}`, "i"),
  }));
  const IRREGULAR = {
    went: "go", gone: "go", was: "be", were: "be", been: "be", is: "be", are: "be", am: "be", had: "have", has: "have",
    did: "do", done: "do", does: "do", made: "make", took: "take", taken: "take", saw: "see", seen: "see", came: "come",
    got: "get", gave: "give", given: "give", bought: "buy", brought: "bring", thought: "think", told: "tell", said: "say",
    found: "find", left: "leave", felt: "feel", kept: "keep", met: "meet", paid: "pay", sent: "send", spent: "spend",
    sold: "sell", stole: "steal", stolen: "steal", won: "win", lost: "lose", wrote: "write", written: "write", ate: "eat",
    eaten: "eat", drank: "drink", began: "begin", begun: "begin", knew: "know", known: "know", grew: "grow", grown: "grow",
    fell: "fall", fallen: "fall", broke: "break", broken: "break", spoke: "speak", spoken: "speak", chose: "choose",
    chosen: "choose", forgot: "forget", forgotten: "forget", understood: "understand", taught: "teach", caught: "catch",
    ran: "run", sat: "sit", stood: "stand", slept: "sleep", built: "build", lent: "lend", led: "lead", drove: "drive",
    driven: "drive", flew: "fly", flown: "fly", wore: "wear", worn: "wear", overcame: "overcome", undertook: "undertake",
    children: "child", people: "person", men: "man", women: "woman", better: "good", best: "good", worse: "bad", worst: "bad",
    rang: "ring", rung: "ring", drew: "draw", drawn: "draw", rose: "rise", risen: "rise", held: "hold", shown: "show", struck: "strike",
    woke: "wake", woken: "wake", became: "become", heard: "hear", hung: "hang", threw: "throw", thrown: "throw", swam: "swim",
    sang: "sing", sung: "sing", rode: "ride", ridden: "ride", hid: "hide", hidden: "hide", froze: "freeze", frozen: "freeze",
    shook: "shake", meant: "mean", dealt: "deal", sought: "seek", fought: "fight", stuck: "stick", fled: "flee", arose: "arise",
    arisen: "arise", withdrew: "withdraw", fed: "feed", laid: "lay", lay: "lie", lain: "lie", bit: "bite", bitten: "bite",
    mice: "mouse", feet: "foot", teeth: "tooth", lives: "life", wives: "wife", knives: "knife", leaves: "leaf",
  };
  function lemmas(word) {
    const w = word.toLowerCase().replace(/’/g, "'").replace(/'s$/, "").replace(/^'+|'+$/g, "");
    const c = [w];
    if (IRREGULAR[w]) c.push(IRREGULAR[w]);
    if (w.endsWith("ies")) c.push(w.slice(0, -3) + "y");
    if (w.endsWith("es")) c.push(w.slice(0, -2));
    if (w.endsWith("s")) c.push(w.slice(0, -1));
    if (w.endsWith("ied")) c.push(w.slice(0, -3) + "y");
    if (w.endsWith("ed")) { c.push(w.slice(0, -2), w.slice(0, -1)); if (/(.)\1ed$/.test(w)) c.push(w.slice(0, -3)); }
    if (w.endsWith("ing")) {
      const b = w.slice(0, -3);
      c.push(b, b + "e");
      if (/(.)\1$/.test(b)) c.push(b.slice(0, -1));
      if (b.endsWith("y")) c.push(b.slice(0, -1) + "ie");
    }
    if (w.endsWith("est")) c.push(w.slice(0, -3), w.slice(0, -2));
    if (w.endsWith("er")) c.push(w.slice(0, -2), w.slice(0, -1));
    if (/ie(r|st)$/.test(w)) c.push(w.replace(/ie(r|st)$/, "y"));
    if (/(.)\1(er|est)$/.test(w)) c.push(w.replace(/.(er|est)$/, ""));
    if (w.endsWith("ly")) c.push(w.slice(0, -2), w.slice(0, -3) + "le");
    return [...new Set(c.filter(Boolean))];
  }
  function lookupLocal(word, sentence) {
    const ls = lemmas(word);
    const found = [];
    const exact = ls.map((l) => VOCAB_BY_WORD.get(l)).find(Boolean);
    if (exact) found.push(exact);
    else {
      // Từ thông dụng (đại từ, giới từ, trợ động từ…) trong từ điển nhỏ đi kèm
      const cw = typeof COMMON_WORDS === "undefined" ? null
        : [word.replace(/’/g, "'"), ...ls].map((l) => COMMON_WORDS[l] || COMMON_WORDS[l.toLowerCase()]).find(Boolean);
      if (cw) found.push({ word: word === "I" || COMMON_WORDS[word] ? word : (ls.find((l) => COMMON_WORDS[l]) || word.toLowerCase()), ipa: "", type: "từ thông dụng", vi: cw, level: "A1" });
      else if (typeof DICT_EXTRA !== "undefined") {
        const l = ls.find((x) => DICT_EXTRA[x]);
        if (l) found.push({ word: l, ipa: "", type: /^\(tên|^\(địa/.test(DICT_EXTRA[l]) ? "tên riêng" : "từ điển", vi: DICT_EXTRA[l], level: "" });
      }
    }
    // Từ ghép có gạch nối (forty-five, hard-working): tra từng phần rồi ghép nghĩa
    if (!found.length && word.includes("-")) {
      const parts = word.split("-").filter(Boolean).map((x) => lookupLocal(x)[0]);
      if (parts.length > 1 && parts.every(Boolean)) found.push({ word, ipa: "", type: "từ ghép", vi: parts.map((x) => `${x.word}: ${x.vi}`).join(" + "), level: "" });
    }
    if (sentence) {
      for (const m of MULTI) {
        if (found.includes(m.v)) continue;
        if (m.tokens.some((t) => ls.includes(t)) && m.re.test(sentence)) found.push(m.v);
      }
    }
    return found.slice(0, 3);
  }
  function lookupVi(text) {
    const t = text.trim().toLowerCase();
    return VOCAB.filter((v) => v.vi.toLowerCase() === t || v.vi.toLowerCase().split(/[,;]\s*/).includes(t)).slice(0, 4);
  }

  async function translateOnline(text, from, to) {
    const key = `${from}|${to}|${text}`;
    if (trCache[key]) return trCache[key];
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}%7C${to}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    let out = data && data.responseData && data.responseData.translatedText;
    if (!out || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(out)) throw new Error("limit");
    const ta = document.createElement("textarea");
    ta.innerHTML = out;
    out = ta.value;
    trCache[key] = out;
    const keys = Object.keys(trCache);
    if (keys.length > 400) keys.slice(0, keys.length - 400).forEach((k) => delete trCache[k]);
    try { localStorage.setItem(TR_KEY, JSON.stringify(trCache)); } catch { /* bộ nhớ đầy: bỏ qua */ }
    return out;
  }

  const pop = document.createElement("div");
  pop.id = "tr-pop";
  pop.className = "tr-pop";
  pop.hidden = true;
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Dịch nhanh");
  document.body.appendChild(pop);
  let hl = null;
  function closePop() {
    pop.hidden = true;
    if (hl) { hl.classList.remove("hl"); hl = null; }
  }
  const offlineMsg = `<span class="hint">Không dịch được lúc này. Hãy kiểm tra kết nối mạng rồi thử lại.</span>`;

  function showEn(el) {
    const word = el.textContent;
    const sentEl = el.closest(".s");
    const sentence = sentEl ? sentEl.textContent.trim() : "";
    if (hl) hl.classList.remove("hl");
    hl = el;
    el.classList.add("hl");
    const local = lookupLocal(word, sentence);
    const head = local[0];
    pop.innerHTML = `
      <button class="tr-x" aria-label="Đóng">×</button>
      <div class="tr-head"><b class="tr-word">${esc(word)}</b>
        <span class="hint">${head && head.word.toLowerCase() === word.toLowerCase() ? esc(head.ipa) : ""}</span>
        <button class="btn secondary small" data-speak="${esc(word)}">🔊</button></div>
      <div class="tr-body">${local.length
        ? local.map((v) => `<div class="tr-item"><b>${esc(v.word)}</b> <span class="hint">${v.ipa ? esc(v.ipa) + " · " : ""}${esc(v.type)}</span>
            ${v.level ? `<span class="tag">${v.level}</span>` : ""}<div class="tr-mean">${esc(v.vi)}</div></div>`).join("")
          + `<div class="hint tr-src">📗 Từ điển EnglishEasy</div>`
        : `<div class="tr-mean" id="tr-auto">⏳ Đang dịch…</div><div class="hint tr-src">🌐 Dịch tự động (MyMemory)</div>`}</div>
      ${sentence && sentence.split(/\s+/).length > 1 ? `
        <div class="tr-sent" id="tr-sent"></div>
        <div class="row"><button class="btn small" id="tr-sentbtn">Dịch cả câu</button>
        <button class="btn secondary small" data-speak="${esc(sentence)}">🔊 Nghe cả câu</button></div>` : ""}`;
    pop.hidden = false;
    if (!local.length) {
      translateOnline(word, "en", "vi")
        .then((t) => { const b = document.getElementById("tr-auto"); if (b) b.textContent = t; })
        .catch(() => { const b = document.getElementById("tr-auto"); if (b) b.innerHTML = offlineMsg; });
    }
    const sb = document.getElementById("tr-sentbtn");
    if (sb) sb.onclick = () => {
      const box = document.getElementById("tr-sent");
      box.innerHTML = "⏳ Đang dịch cả câu…";
      translateOnline(sentence, "en", "vi")
        .then((t) => { box.innerHTML = `<b>Nghĩa cả câu:</b> ${esc(t)} <span class="hint">(dịch tự động)</span>`; })
        .catch(() => { box.innerHTML = offlineMsg; });
    };
  }

  function showVi(el) {
    const text = el.textContent.trim();
    const en = el.dataset.en;
    if (hl) hl.classList.remove("hl");
    hl = el;
    el.classList.add("hl");
    const matches = en ? [] : lookupVi(text);
    pop.innerHTML = `
      <button class="tr-x" aria-label="Đóng">×</button>
      <div class="tr-head"><b class="tr-word">${esc(text)}</b> <span class="tag">VI → EN</span></div>
      <div class="tr-body">${en
        ? `<div class="tr-mean">${enHTML(en)}</div><div class="row"><button class="btn secondary small" data-speak="${esc(en)}">🔊 Nghe</button></div>
           <div class="hint tr-src">📗 Câu tiếng Anh gốc</div>`
        : matches.length
          ? matches.map((v) => `<div class="tr-item"><b>${esc(v.word)}</b> <span class="hint">${esc(v.ipa)}</span> <span class="tag">${v.level}</span>
              <button class="btn secondary small" data-speak="${esc(v.word)}">🔊</button></div>`).join("") + `<div class="hint tr-src">📗 Từ điển EnglishEasy</div>`
          : `<div class="tr-mean" id="tr-auto">⏳ Đang dịch…</div><div class="hint tr-src">🌐 Dịch tự động (MyMemory)</div>`}</div>`;
    pop.hidden = false;
    if (!en && !matches.length) {
      translateOnline(text, "vi", "en")
        .then((t) => {
          const b = document.getElementById("tr-auto");
          if (b) b.innerHTML = `${esc(t)} <button class="btn secondary small" data-speak="${esc(t)}">🔊</button>`;
        })
        .catch(() => { const b = document.getElementById("tr-auto"); if (b) b.innerHTML = offlineMsg; });
    }
  }

  document.addEventListener("click", (e) => {
    const sp = e.target.closest("[data-speak]");
    if (sp && pop.contains(sp)) { speak(sp.dataset.speak); return; }
    if (e.target.closest(".tr-x")) { closePop(); return; }
    if (pop.contains(e.target) && !e.target.closest(".w")) return;
    const w = e.target.closest(".w");
    if (w) { showEn(w); return; }
    const v = e.target.closest(".vi-tr");
    if (v) { showVi(v); return; }
    closePop();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });

  // ---------- Luyện thi Aptis (js/aptis.js) ----------
  if (typeof aptisModule === "function") {
    APTIS = aptisModule({ html, esc, enHTML, viHTML, on, shuffle, addXP, save, state: () => state });
    Object.assign(views, APTIS.views);
  }

  // ---------- Điều hướng ----------
  function route() {
    const name = (location.hash || "#home").slice(1);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    closePop();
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
