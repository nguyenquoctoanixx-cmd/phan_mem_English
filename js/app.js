/* EnglishEasy – ứng dụng học tiếng Anh chạy hoàn toàn trên trình duyệt. */
(function () {
  "use strict";

  // ---------- Lưu trữ tiến độ ----------
  const STORE_KEY = "englisheasy:v1";
  const DAY = 24 * 60 * 60 * 1000;
  // Khoảng cách ôn tập (ngày) theo từng "hộp" Leitner
  const INTERVALS = [0, 1, 3, 7, 14, 30];

  const defaultState = () => ({
    level: "A2",
    cards: {},          // id -> { box, due }
    xp: 0,
    streak: 0,
    lastDay: null,      // "YYYY-MM-DD"
    done: {},           // id bài ngữ pháp/đọc/nghe đã hoàn thành -> điểm cao nhất (0..1)
  });

  let state = load();

  function load() {
    try {
      return Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORE_KEY)) || {});
    } catch {
      return defaultState();
    }
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

  function today() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  // Cộng điểm kinh nghiệm và cập nhật chuỗi ngày học liên tiếp
  function addXP(n) {
    const t = today();
    if (state.lastDay !== t) {
      const yesterday = new Date(Date.now() - DAY);
      const y = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
      state.streak = state.lastDay === y ? state.streak + 1 : 1;
      state.lastDay = t;
    }
    state.xp += n;
    save();
  }

  function markDone(id, score) {
    state.done[id] = Math.max(state.done[id] || 0, score);
    save();
  }

  // ---------- Tiện ích ----------
  const $view = document.getElementById("view");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byLevel = (arr) => arr.filter((x) => x.level === state.level);
  const normalize = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();

  // Đọc tiếng Anh bằng giọng của trình duyệt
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

  function html(strings) { $view.innerHTML = strings; $view.focus({ preventScroll: true }); }

  // ---------- Từ vựng: lặp lại ngắt quãng ----------
  function cardState(id) { return state.cards[id] || { box: 0, due: 0, seen: false }; }
  function dueCards() {
    const now = Date.now();
    return byLevel(VOCAB).filter((w) => cardState(w.id).due <= now);
  }
  function learnedCount(level) {
    return VOCAB.filter((w) => (!level || w.level === level) && cardState(w.id).box >= 2).length;
  }
  function grade(id, remembered) {
    const c = cardState(id);
    c.box = remembered ? Math.min(c.box + 1, INTERVALS.length - 1) : 0;
    // Thẻ chưa nhớ sẽ quay lại sau 1 phút trong phiên học
    c.due = remembered ? Date.now() + INTERVALS[c.box] * DAY : Date.now() + 60 * 1000;
    c.seen = true;
    state.cards[id] = c;
    addXP(remembered ? 5 : 2);
  }

  // ---------- Các màn hình ----------
  const views = {
    home() {
      const lvl = state.level;
      const total = byLevel(VOCAB).length;
      const learned = learnedCount(lvl);
      const due = dueCards().length;
      const lessons = [...byLevel(GRAMMAR), ...byLevel(READING)];
      const lessonsDone = lessons.filter((l) => state.done[l.id] >= 0.6).length;
      html(`
        <h1>Chào bạn! 👋</h1>
        <p class="sub">Trình độ đang học: <b>${lvl}</b>. Mỗi ngày chỉ cần 10–15 phút.</p>
        <div class="grid">
          <div class="card stat"><div class="num">🔥 ${state.streak}</div><div class="label">ngày liên tiếp</div></div>
          <div class="card stat"><div class="num">${state.xp}</div><div class="label">điểm XP</div></div>
          <div class="card stat"><div class="num">${learned}/${total}</div><div class="label">từ đã thuộc (${lvl})</div></div>
          <div class="card stat"><div class="num">${lessonsDone}/${lessons.length}</div><div class="label">bài đã qua (${lvl})</div></div>
        </div>
        <h2>Gợi ý hôm nay</h2>
        <div class="card list-item" data-go="flashcards">
          <div><b>🃏 Ôn từ vựng</b><div class="hint">${due ? `${due} thẻ đang chờ bạn ôn` : "Bạn đã ôn hết thẻ hôm nay – tuyệt vời!"}</div></div><span>›</span>
        </div>
        <div class="card list-item" data-go="grammar">
          <div><b>📘 Một chủ điểm ngữ pháp</b><div class="hint">Giải thích bằng tiếng Việt + bài tập</div></div><span>›</span>
        </div>
        <div class="card list-item" data-go="listening">
          <div><b>🎧 Nghe & chép chính tả</b><div class="hint">Luyện tai với câu ngắn</div></div><span>›</span>
        </div>
      `);
      $view.querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => (location.hash = el.dataset.go)));
    },

    flashcards() {
      let queue = shuffle(dueCards());
      let flipped = false;
      const total = queue.length;

      function render() {
        if (!queue.length) {
          html(`
            <h1>Từ vựng ${state.level}</h1>
            <div class="card" style="text-align:center">
              <p style="font-size:2rem;margin:0">🎉</p>
              <p><b>Hết thẻ cần ôn!</b> Các thẻ sẽ quay lại đúng lúc bạn sắp quên.</p>
              <div class="row" style="justify-content:center">
                <a class="btn" href="#quiz">Làm bài kiểm tra từ</a>
                <button class="btn secondary" id="all">Xem toàn bộ từ</button>
              </div>
            </div>
            <div id="wordlist"></div>`);
          document.getElementById("all").onclick = () => {
            document.getElementById("wordlist").innerHTML = byLevel(VOCAB).map((w) => `
              <div class="card list-item" data-say="${esc(w.word)}">
                <div><b>${esc(w.word)}</b> <span class="hint">${esc(w.ipa)} · ${esc(w.type)}</span><div>${esc(w.vi)}</div></div>
                <span class="tag">${"★".repeat(cardState(w.id).box) || "mới"}</span>
              </div>`).join("");
            document.querySelectorAll("[data-say]").forEach((el) => (el.onclick = () => speak(el.dataset.say)));
          };
          return;
        }
        const w = queue[0];
        const done = total - queue.length;
        html(`
          <h1>Từ vựng ${state.level}</h1>
          <p class="sub">Nhìn từ, tự nhớ nghĩa, rồi chạm vào thẻ để kiểm tra.</p>
          <div class="progress"><div style="width:${(done / total) * 100}%"></div></div>
          <div class="card flash" id="card">
            <span class="tag">${esc(w.topic)}</span>
            <div class="word">${esc(w.word)}</div>
            <div class="ipa">${esc(w.ipa)} · ${esc(w.type)}</div>
            ${flipped ? `
              <div class="meaning" style="margin-top:14px">${esc(w.vi)}</div>
              <div class="example">"${esc(w.example)}"</div>`
            : `<p class="hint" style="margin-top:14px">Chạm để xem nghĩa</p>`}
          </div>
          <div class="row">
            <button class="btn secondary" id="say">🔊 Nghe</button>
            ${flipped ? `
              <button class="btn bad" id="no">Chưa nhớ</button>
              <button class="btn good" id="yes">Nhớ rồi</button>` : ""}
            <span class="hint">Còn ${queue.length} thẻ</span>
          </div>`);
        document.getElementById("card").onclick = () => { if (!flipped) { flipped = true; render(); } };
        document.getElementById("say").onclick = () => speak(flipped ? `${w.word}. ${w.example}` : w.word);
        if (flipped) {
          document.getElementById("yes").onclick = () => { grade(w.id, true); queue.shift(); flipped = false; render(); };
          document.getElementById("no").onclick = () => { grade(w.id, false); queue.push(queue.shift()); flipped = false; render(); };
        }
      }
      render();
    },

    quiz() {
      const pool = byLevel(VOCAB);
      const qs = shuffle(pool).slice(0, 8).map((w, i) => {
        const wrong = shuffle(pool.filter((x) => x.id !== w.id)).slice(0, 3);
        // Xen kẽ 2 dạng: Anh → Việt và điền từ vào câu (nếu tìm được từ trong câu ví dụ)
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
        title: `Kiểm tra từ vựng ${state.level}`,
        questions: qs,
        onAnswer: (q, ok) => { if (ok) grade(q.word.id, true); },
        onFinish: (score) => addXP(Math.round(score * 20)),
        again: () => views.quiz(),
      });
    },

    grammar() {
      const items = byLevel(GRAMMAR);
      html(`
        <h1>Ngữ pháp ${state.level}</h1>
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
        <h1>Đọc hiểu ${state.level}</h1>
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
          const score = correct / items.length;
          addXP(Math.round(score * 20));
          return html(resultCard(`Nghe ${state.level}`, correct, items.length, "#listening"));
        }
        const item = items[i];
        html(`
          <h1>Nghe & chép chính tả ${state.level}</h1>
          <p class="sub">Bấm nghe (có thể nghe nhiều lần), rồi gõ lại câu bạn nghe được.</p>
          <div class="progress"><div style="width:${(i / items.length) * 100}%"></div></div>
          <div class="card">
            <div class="row">
              <button class="btn" id="play">▶ Nghe</button>
              <button class="btn secondary" id="slow">🐢 Nghe chậm</button>
            </div>
            <p></p>
            <input type="text" id="answer" placeholder="Gõ câu bạn nghe được..." autocomplete="off" autocapitalize="off" spellcheck="false" />
            <div id="fb" class="feedback"></div>
            <p></p>
            <button class="btn" id="check">Kiểm tra</button>
          </div>`);
        const input = document.getElementById("answer");
        document.getElementById("play").onclick = () => speak(item.text, 0.9);
        document.getElementById("slow").onclick = () => speak(item.text, 0.6);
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
        document.getElementById("check").onclick = check;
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
        <h1>Luyện nói ${state.level}</h1>
        <p class="sub">Nghe mẫu câu, rồi bấm 🎤 và đọc lại. Ứng dụng sẽ chấm độ chính xác.</p>
        ${SR ? "" : `<div class="card hint">⚠️ Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy dùng Google Chrome hoặc Microsoft Edge để chấm phát âm. Bạn vẫn có thể nghe mẫu và tự luyện.</div>`}
        ${items.map((p, idx) => `
          <div class="card">
            <span class="tag">${esc(p.situation)}</span>
            <p style="font-size:1.15rem;margin:10px 0 2px"><b>${esc(p.en)}</b></p>
            <p class="hint" style="margin:0 0 10px">${esc(p.vi)}</p>
            <div class="row">
              <button class="btn secondary" data-say="${idx}">🔊 Nghe mẫu</button>
              ${SR ? `<button class="btn" data-rec="${idx}">🎤 Nói</button>` : ""}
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
          // Chọn kết quả nhận diện khớp nhất với câu mẫu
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
  };

  // ---------- Bài ngữ pháp & đọc ----------
  function badge(id) {
    const s = state.done[id];
    if (s === undefined) return `<span class="tag">mới</span>`;
    return `<span class="tag">${s >= 0.6 ? "✔" : "↻"} ${Math.round(s * 100)}%</span>`;
  }

  function grammarLesson(g) {
    runQuiz({
      title: g.title,
      intro: `
        <div class="explain">${esc(g.explain)}</div>
        <p class="pattern">💡 ${esc(g.pattern)}</p>`,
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
      intro: `
        <div class="row" style="margin-bottom:8px"><button class="btn secondary" id="readall">🔊 Nghe cả bài</button></div>
        <div class="passage">${passage}</div>`,
      keepIntro: true,
      questions: r.questions.map((q) => ({ prompt: esc(q.q), options: q.options, answer: q.answer })),
      onFinish: (score) => { markDone(r.id, score); addXP(Math.round(score * 15)); },
      again: () => readingLesson(r),
      back: "#reading",
      afterRender: () => {
        const btn = document.getElementById("readall");
        if (btn) btn.onclick = () => speak(r.text);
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
        document.getElementById("again").onclick = again;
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
          <p style="font-size:1.1rem">${q.prompt}</p>
          <div class="options">
            ${q.options.map((o, k) => `<button class="option" data-k="${k}">${esc(o)}</button>`).join("")}
          </div>
          <div id="fb" class="feedback"></div>
        </div>`);
      afterRender && afterRender();
      const buttons = $view.querySelectorAll(".option");
      buttons.forEach((b) => (b.onclick = () => {
        const k = Number(b.dataset.k);
        const ok = k === q.answer;
        if (ok) correct++;
        onAnswer && onAnswer(q, ok);
        buttons.forEach((x) => { x.disabled = true; });
        buttons[q.answer].classList.add("correct");
        if (!ok) b.classList.add("wrong");
        document.getElementById("fb").innerHTML = `
          <div class="${ok ? "ok" : "no"}">${ok ? "✔ Đúng rồi!" : "✘ Chưa đúng."}</div>
          ${q.why ? `<div class="hint">${esc(q.why)}</div>` : ""}
          <p><button class="btn" id="next">${i + 1 < questions.length ? "Câu tiếp →" : "Xem kết quả"}</button></p>`;
        document.getElementById("next").onclick = () => { i++; render(); };
        document.getElementById("next").focus();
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
        <div class="stat"><div class="num">${correct}/${total}</div><div class="label">${pct}% · ${msg}</div></div>
        <p></p>
        <div class="row" style="justify-content:center">
          <button class="btn" id="again">Làm lại</button>
          ${back ? `<a class="btn secondary" href="${back}">Bài khác</a>` : `<a class="btn secondary" href="#home">Về trang chủ</a>`}
        </div>
      </div>`;
  }

  // So sánh câu đúng với câu người học gõ/nói, tô màu từ đúng/sai
  function compareWords(target, attempt) {
    const t = normalize(target).split(" ");
    const a = normalize(attempt).split(" ").filter(Boolean);
    // Dãy con chung dài nhất (LCS) để căn chỉnh từ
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
    const words = target.split(/\s+/);
    const out = words.map((w, k) => `<span class="${matched.has(k) ? "ok" : "miss"}">${esc(w)}</span>`).join(" ");
    const ratio = t.length ? dp[0][0] / Math.max(t.length, a.length) : 0;
    return { html: out, ratio };
  }

  // ---------- Điều hướng ----------
  function route() {
    const name = (location.hash || "#home").slice(1);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    (views[name] || views.home)();
    document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${name}`));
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
  setLevel(state.level);
})();
