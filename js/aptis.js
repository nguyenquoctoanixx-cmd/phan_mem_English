/* EnglishEasy – phần Luyện thi Aptis (đề thi thử, luyện từng dạng bài, chấm điểm ước tính). */
// eslint-disable-next-line no-unused-vars
function aptisModule(EE) {
  "use strict";
  const { html, esc, enHTML, on, shuffle, addXP, save } = EE;
  const $ = (id) => document.getElementById(id);
  const $view = document.getElementById("view");
  const COMP = Object.fromEntries(APTIS_INFO.components.map((c) => [c.id, c]));
  const LETTERS = "ABCDEFGH";
  const store = () => {
    const s = EE.state();
    if (!s.aptis) s.aptis = { best: {}, history: [] };
    const a = s.aptis;
    if (!a.stats) a.stats = {};  // "reading:p3" → {ok, total}: tỉ lệ đúng theo dạng bài
    if (!a.seen) a.seen = {};    // "t2:reading:p3" → số lần đã làm
    if (!a.wrong) a.wrong = [];  // sổ câu sai: mã câu hỏi, ví dụ "t1|g|4"
    return a;
  };
  // Ngữ cảnh khi được mở từ Lộ trình: nút quay lại + báo hoàn thành
  let ctx = null;
  const backHref = () => (ctx ? ctx.back : "#aptis");
  const backLabel = () => (ctx ? "📅 Về lộ trình" : "Về trang Aptis");
  const wc = (t) => (String(t || "").match(/[A-Za-zÀ-ỹ0-9][A-Za-zÀ-ỹ0-9'’-]*/g) || []).length;
  const toLevel = (score) => APTIS_INFO.scale.find((x) => score >= x.min).level;
  const to50 = (got, max) => (max ? Math.round((got / max) * 50) : 0);
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const nl2br = (t) => esc(t).replace(/\n/g, "<br>");
  const enPara = (t) => String(t).split("\n").map((l) => (l.trim() ? enHTML(l) : "")).join("<br>");

  // ---------- Đọc bằng 2 giọng (nam/nữ) ----------
  let voices = [];
  const loadVoices = () => { voices = ("speechSynthesis" in window) ? speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)) : []; };
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.addEventListener("voiceschanged", loadVoices); }
  function voiceFor(who) {
    const pick = (re) => voices.find((v) => re.test(v.name));
    if (who === "M") return pick(/\bmale\b|daniel|david|george|james|guy|fred|alex|aaron|arthur|ryan|thomas|rishi/i) || voices[1] || voices[0];
    if (who === "W") return pick(/female|samantha|serena|kate|susan|zira|jenny|aria|libby|sonia|karen|moira|tessa|victoria|hazel/i) || voices[0];
    return pick(/en-GB|united kingdom|british/i) || voices[0];
  }
  function speakLines(lines, onEnd, rate = 0.92) {
    if (!("speechSynthesis" in window)) { alert("Trình duyệt của bạn chưa hỗ trợ đọc văn bản. Hãy dùng Chrome, Edge hoặc Safari."); return; }
    speechSynthesis.cancel();
    lines.forEach(([who, text], i) => {
      const u = new SpeechSynthesisUtterance(text);
      const v = voiceFor(who);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
      u.rate = rate;
      u.pitch = who === "M" ? 0.8 : who === "W" ? 1.15 : 1;
      if (i === lines.length - 1 && onEnd) u.onend = onEnd;
      speechSynthesis.speak(u);
    });
  }

  // Nút nghe có giới hạn số lần (thi thật: tối đa 2 lần)
  const plays = {};
  let playerLines = {};
  function player(id, lines, limit, label = "▶ Nghe") {
    playerLines[id] = lines;
    const used = plays[id] || 0;
    const left = limit ? limit - used : null;
    return `<button class="btn small ${left === 0 ? "secondary" : ""}" data-play="${id}" ${left === 0 ? "disabled" : ""}>${label}${limit ? ` <span class="hint-in">(còn ${left} lần)</span>` : ""}</button>`;
  }
  function bindPlayers(limit, rerender) {
    $view.querySelectorAll("[data-play]").forEach((b) => (b.onclick = () => {
      const id = b.dataset.play;
      if (limit && (plays[id] || 0) >= limit) return;
      plays[id] = (plays[id] || 0) + 1;
      b.disabled = true;
      b.innerHTML = "🔊 Đang phát...";
      speakLines(playerLines[id], () => rerender && rerender());
    }));
  }

  // ---------- Tạo trang câu hỏi cho từng phần thi ----------
  function mcqItem(prompt, opts, answer, why) {
    const o = shuffle(opts.map((t, i) => ({ t, i })));
    return { prompt, options: o.map((x) => x.t), answer: o.findIndex((x) => x.i === answer), why };
  }
  const blank = (q) => esc(q).replace("___", '<span class="blank">______</span>');

  function buildPages(test, comp, part) {
    const P = [];
    const want = (p) => !part || part === p;
    if (comp === "gv") {
      if (want("grammar")) for (let i = 0; i < test.grammar.length; i += 5)
        P.push({ type: "mcq", title: `Ngữ pháp · Câu ${i + 1}–${Math.min(i + 5, test.grammar.length)}`, instr: "Choose the word or phrase that best completes each sentence or conversation.",
          pid: "gv:grammar", items: test.grammar.slice(i, i + 5).map(([q, o, a, why], j) => ({ ...mcqItem(blank(q), o, a, why), ref: `${test.id}|g|${i + j}` })) });
      if (want("vocab")) test.vocab.forEach((v, k) => {
        const options = [...v.pairs.map((p) => p[1]), ...v.extra].sort((a, b) => a.localeCompare(b));
        P.push({ type: "match", pid: "gv:vocab", title: `Từ vựng · Nhóm ${k + 1}`, instr: v.instr, prompts: v.pairs.map((p) => p[0]), options, answers: v.pairs.map((p) => options.indexOf(p[1])),
          refs: v.pairs.map((_, j) => `${test.id}|v|${k}|${j}`) });
      });
    }
    if (comp === "reading") {
      const r = test.reading;
      if (want("p1")) P.push({ type: "gap", pid: "reading:p1", title: "Phần 1 – Hiểu câu", instr: "Read the text. Choose the best word for each gap.", heading: r.p1.title, text: r.p1.text,
        gaps: r.p1.gaps.map(([o, a]) => mcqItem("", o, a)) });
      if (want("p2")) r.p2.forEach((s, k) => {
        const rest = s.sentences.slice(1);
        let init = shuffle(rest.map((_, i) => i));
        while (init.every((v, i) => v === i)) init = shuffle(init);
        P.push({ type: "order", pid: "reading:p2", title: `Phần 2 – Sắp xếp câu (${k + 1}/${r.p2.length})`, instr: "Put the sentences in the right order. The first sentence is done for you.", heading: s.title, first: s.sentences[0], rest, init });
      });
      if (want("p3")) P.push({ type: "opinion", pid: "reading:p3", title: "Phần 3 – Nối ý kiến", instr: r.p3.topic + " Read the texts and answer the questions.", people: r.p3.people, qs: r.p3.qs });
      if (want("p4")) {
        const heads = shuffle([...r.p4.headings, r.p4.extra]);
        P.push({ type: "headings", pid: "reading:p4", title: "Phần 4 – Chọn tiêu đề", instr: "Read the text. Choose the best heading for each paragraph. There is one heading you do not need.", heading: r.p4.title, paras: r.p4.paras, headings: heads, answers: r.p4.headings.map((h) => heads.indexOf(h)) });
      }
    }
    if (comp === "listening") {
      const l = test.listening;
      if (want("p1")) l.p1.forEach((it, k) => P.push({ type: "lmcq", pid: "listening:p1", title: `Phần 1 – Câu ${k + 1}/${l.p1.length}`, instr: "Listen and choose the correct answer.", lines: it.lines, item: { ...mcqItem(esc(it.q), it.options, it.answer, it.why), ref: `${test.id}|l|${k}` } }));
      if (want("p2")) P.push({ type: "lmatch", pid: "listening:p2", title: "Phần 2 – Nối thông tin", instr: l.p2.topic, speakers: l.p2.speakers, options: l.p2.options, answers: l.p2.answers });
      if (want("p3")) P.push({ type: "lmwb", pid: "listening:p3", title: "Phần 3 – Ý kiến", instr: l.p3.topic, lines: l.p3.lines, qs: l.p3.qs });
      if (want("p4")) l.p4.forEach((m, k) => P.push({ type: "lmono", pid: "listening:p4", title: `Phần 4 – Bài nói dài (${k + 1}/${l.p4.length})`, instr: m.intro + " Choose the correct answers.", lines: m.lines,
        items: m.qs.map(([q, o, a]) => mcqItem(esc(q), o, a)) }));
    }
    if (comp === "writing") {
      const w = test.writing;
      if (want("p1")) P.push({ type: "write", part: 1, pid: "writing:p1", title: "Phần 1 – Trả lời ngắn", instr: w.p1.intro, context: w.context,
        fields: w.p1.qs.map((q, i) => ({ q, min: 1, max: 5, sample: w.p1.sample[i], short: true })) });
      if (want("p2")) P.push({ type: "write", part: 2, pid: "writing:p2", title: "Phần 2 – Điền biểu mẫu", instr: w.p2.prompt, context: w.context,
        fields: [{ q: "", min: 20, max: 30, sample: w.p2.sample }] });
      if (want("p3")) P.push({ type: "write", part: 3, pid: "writing:p3", title: "Phần 3 – Trò chuyện trong nhóm", instr: w.p3.intro, context: w.context,
        fields: w.p3.qs.map(([who, q, sample]) => ({ who, q, min: 30, max: 40, sample })) });
      if (want("p4")) P.push({ type: "write", part: 4, pid: "writing:p4", title: "Phần 4 – Viết email", instr: "Read the email from the club and write two emails.", context: w.context, email: w.p4.email,
        fields: [
          { q: w.p4.informal.task, min: 40, max: 60, sample: w.p4.informal.sample, kind: "informal", label: "✉️ Email cho bạn (khoảng 50 từ)" },
          { q: w.p4.formal.task, min: 120, max: 150, sample: w.p4.formal.sample, kind: "formal", label: "📨 Email trang trọng (120–150 từ)" },
        ] });
    }
    return P;
  }

  // ---------- Hiển thị từng loại trang ----------
  const sel = (key, options, val, cls = "") => `<select class="ap-sel ${cls}" data-a="${key}"><option value="">– chọn –</option>${options.map((o, i) => `<option value="${i}" ${val === i ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
  const radios = (pi, key, item, val) => `<div class="ap-opts">${item.options.map((o, i) => `
    <label class="ap-opt ${val === i ? "on" : ""}"><input type="radio" name="r${pi}_${key}" data-a="${key}" value="${i}" ${val === i ? "checked" : ""}/> <span>${esc(o)}</span></label>`).join("")}</div>`;

  function renderPage(p, a, pi, mode) {
    const limit = mode.practice ? 0 : 2;
    switch (p.type) {
      case "mcq":
        return p.items.map((it, k) => `<div class="card"><div class="hint">Câu ${k + 1}</div><p class="ap-q">${it.prompt}</p>${radios(pi, k, it, a[k])}</div>`).join("");
      case "match":
        return `<div class="card">${p.prompts.map((pr, k) => `<div class="ap-match"><span class="ap-left">${k + 1}. ${blank(pr)}</span>${sel(k, p.options, a[k])}</div>`).join("")}</div>`;
      case "gap": {
        const body = esc(p.text).replace(/\{(\d)\}/g, (_, n) => sel(n, p.gaps[n].options, a[n], "inline")).replace(/\n/g, "<br>");
        return `<div class="card ap-letter"><b>${esc(p.heading)}</b><p>${body}</p></div>`;
      }
      case "order": {
        const order = a.order || p.init;
        return `<div class="card"><b>${esc(p.heading)}</b>
          <div class="ap-sent fixed">0. ${enHTML(p.first)}</div>
          ${order.map((si, pos) => `<div class="ap-sent"><span class="ap-num">${pos + 1}</span><span class="ap-stext">${esc(p.rest[si])}</span>
            <span class="ap-arrows"><button class="btn secondary small" data-up="${pos}" ${pos === 0 ? "disabled" : ""} aria-label="Lên">▲</button><button class="btn secondary small" data-down="${pos}" ${pos === order.length - 1 ? "disabled" : ""} aria-label="Xuống">▼</button></span></div>`).join("")}
          <p class="hint" style="margin-bottom:0">Bấm ▲ ▼ để di chuyển câu. Mẹo: tìm từ nối (First, Then, However...) và đại từ (it, they, this...).</p></div>`;
      }
      case "opinion":
        return `<div class="grid-2">${p.people.map(([name, text], k) => `<div class="card"><b>${LETTERS[k]}. ${esc(name)}</b><p class="ap-text">${enHTML(text)}</p></div>`).join("")}</div>
          <div class="card">${p.qs.map(([q], k) => `<div class="ap-match"><span class="ap-left">${k + 1}. ${esc(q)}</span>${sel(k, p.people.map(([n], i) => `${LETTERS[i]}. ${n}`), a[k])}</div>`).join("")}</div>`;
      case "headings":
        return `<div class="card"><b>Các tiêu đề</b><ol class="ap-heads" type="A">${p.headings.map((h) => `<li>${esc(h)}</li>`).join("")}</ol></div>
          <h3 class="ap-title">${esc(p.heading)}</h3>
          ${p.paras.map((t, k) => `<div class="card"><div class="ap-match" style="margin-bottom:8px"><b>Đoạn ${k + 1}</b>${sel(k, p.headings.map((h, i) => `${LETTERS[i]}. ${h}`), a[k], "wide")}</div><p class="ap-text">${enHTML(t)}</p></div>`).join("")}`;
      case "lmcq":
        return `<div class="card"><div class="row">${player(`p${pi}`, p.lines, limit)}</div>
          <p class="ap-q">${p.item.prompt}</p>${radios(pi, 0, p.item, a[0])}</div>`;
      case "lmatch":
        return `<div class="card hint">Các lựa chọn: ${p.options.map((o, i) => `<b>${LETTERS[i]}</b>. ${esc(o)}`).join(" · ")}</div>
          ${p.speakers.map((s, k) => `<div class="card"><div class="ap-match"><span class="ap-left">${player(`p${pi}s${k}`, [[k % 2 ? "M" : "W", s]], limit, `▶ Người ${k + 1}`)}</span>${sel(k, p.options.map((o, i) => `${LETTERS[i]}. ${o}`), a[k], "wide")}</div></div>`).join("")}`;
      case "lmwb":
        return `<div class="card"><div class="row">${player(`p${pi}`, p.lines, limit, "▶ Nghe cuộc thảo luận")}</div></div>
          <div class="card">${p.qs.map(([q], k) => `<div class="ap-match"><span class="ap-left">${k + 1}. ${esc(q)}</span>${sel(k, ["Man (người nam)", "Woman (người nữ)", "Both (cả hai)"], a[k])}</div>`).join("")}</div>`;
      case "lmono":
        return `<div class="card"><div class="row">${player(`p${pi}`, p.lines, limit)}</div></div>
          ${p.items.map((it, k) => `<div class="card"><p class="ap-q">${k + 1}. ${it.prompt}</p>${radios(pi, k, it, a[k])}</div>`).join("")}`;
      case "write":
        return `<div class="card hint">📌 ${esc(p.context)}</div>
          ${p.email ? `<div class="card ap-email"><div class="hint">Email từ câu lạc bộ:</div>${enPara(p.email)}</div>` : ""}
          ${p.fields.map((f, k) => {
            const v = a[k] || "";
            const n = wc(v);
            const ok = n >= f.min && n <= f.max;
            return `<div class="card">
              ${f.label ? `<b>${f.label}</b>` : ""}
              ${f.who ? `<div class="ap-chat"><span class="ap-avatar">${esc(f.who[0])}</span><div><b>${esc(f.who)}</b><div>${enHTML(f.q)}</div></div></div>` : f.q ? `<p class="ap-q">${f.short ? `${k + 1}. ` : ""}${enHTML(f.q)}</p>` : ""}
              ${f.short ? `<input type="text" data-a="${k}" value="${esc(v)}" autocomplete="off" />`
                : `<textarea data-a="${k}" rows="${f.max > 100 ? 10 : f.max > 45 ? 5 : 4}" spellcheck="false">${esc(v)}</textarea>`}
              <div class="ap-wc ${v ? (ok ? "ok" : "no") : ""}" data-wc="${k}">${n} từ · yêu cầu ${f.min === f.max ? f.min : `${f.min}–${f.max}`} từ</div>
            </div>`;
          }).join("")}`;
    }
    return "";
  }

  // ---------- Chấm từng loại trang ----------
  const mark = (ok) => (ok ? "✔" : "✘");
  function gradePage(p, a) {
    let got = 0, max = 0, out = "";
    const marks = []; // [mã câu, đúng/sai] để cập nhật sổ câu sai
    const line = (ok, text, extra = "") => `<div class="ap-rev ${ok ? "ok" : "no"}">${mark(ok)} ${text}${extra}</div>`;
    switch (p.type) {
      case "mcq":
      case "lmono":
        p.items.forEach((it, k) => {
          const ok = a[k] === it.answer; max++; if (ok) got++;
          if (it.ref) marks.push([it.ref, ok]);
          out += line(ok, `${it.prompt.replace('<span class="blank">______</span>', `<b>${esc(it.options[it.answer])}</b>`)}`,
            `${ok ? "" : ` <span class="hint">· bạn chọn: ${a[k] === undefined ? "(bỏ trống)" : esc(it.options[a[k]])}</span>`}${it.why ? `<div class="hint">💡 ${esc(it.why)}</div>` : ""}`);
        });
        break;
      case "lmcq": {
        const it = p.item, ok = a[0] === it.answer; max++; if (ok) got++;
        if (it.ref) marks.push([it.ref, ok]);
        out += line(ok, `${it.prompt} → <b>${esc(it.options[it.answer])}</b>`, `${ok ? "" : ` <span class="hint">· bạn chọn: ${a[0] === undefined ? "(bỏ trống)" : esc(it.options[a[0]])}</span>`}${it.why ? `<div class="hint">💡 ${esc(it.why)}</div>` : ""}`);
        break;
      }
      case "match":
        p.prompts.forEach((pr, k) => { const ok = a[k] === p.answers[k]; max++; if (ok) got++; if (p.refs) marks.push([p.refs[k], ok]); out += line(ok, `${blank(pr)} → <b>${esc(p.options[p.answers[k]])}</b>`, ok ? "" : ` <span class="hint">· bạn chọn: ${a[k] === undefined ? "(bỏ trống)" : esc(p.options[a[k]])}</span>`); });
        break;
      case "gap":
        p.gaps.forEach((g, k) => { const ok = a[k] === g.answer; max++; if (ok) got++; out += line(ok, `Chỗ trống ${k + 1}: <b>${esc(g.options[g.answer])}</b>`, ok ? "" : ` <span class="hint">· bạn chọn: ${a[k] === undefined ? "(bỏ trống)" : esc(g.options[a[k]])}</span>`); });
        break;
      case "order": {
        const order = a.order || p.init;
        order.forEach((si, pos) => { const ok = si === pos; max++; if (ok) got++; });
        out += `<div class="hint">Thứ tự đúng:</div><ol start="0" class="ap-ol"><li>${enHTML(p.first)}</li>${p.rest.map((s, i) => `<li class="${order[i] === i ? "ok" : "no"}">${enHTML(s)}</li>`).join("")}</ol>`;
        break;
      }
      case "opinion":
        p.qs.forEach(([q, ans], k) => { const ok = a[k] === ans; max++; if (ok) got++; out += line(ok, `${esc(q)} → <b>${LETTERS[ans]}. ${esc(p.people[ans][0])}</b>`); });
        break;
      case "headings":
        p.paras.forEach((t, k) => { const ok = a[k] === p.answers[k]; max++; if (ok) got++; out += line(ok, `Đoạn ${k + 1} → <b>${esc(p.headings[p.answers[k]])}</b>`); });
        break;
      case "lmatch":
        p.speakers.forEach((s, k) => { const ok = a[k] === p.answers[k]; max++; if (ok) got++; out += line(ok, `Người ${k + 1} → <b>${esc(p.options[p.answers[k]])}</b>`, `<div class="hint ap-script">“${enHTML(s)}”</div>`); });
        break;
      case "lmwb": {
        const map = { M: 0, W: 1, B: 2 }, names = ["Man", "Woman", "Both"];
        p.qs.forEach(([q, ans], k) => { const ok = a[k] === map[ans]; max++; if (ok) got++; out += line(ok, `${esc(q)} → <b>${names[map[ans]]}</b>`); });
        break;
      }
    }
    if (p.lines && p.type !== "lmatch") out += `<details class="ap-script-box"><summary>📜 Xem lời thoại (chạm vào từ để dịch)</summary>${p.lines.map(([who, t]) => `<p><b>${who === "M" ? "Man" : who === "W" ? "Woman" : "Speaker"}:</b> ${enHTML(t)}</p>`).join("")}</details>`;
    return { got, max, out, marks };
  }

  // ---------- Thống kê dạng bài + sổ câu sai ----------
  // results: [{ pid, got, max, marks }]
  function record(test, results) {
    const st = store();
    const real = test && !test.review;
    const seenPids = new Set();
    results.forEach((r) => {
      if (real && r.pid && r.max) {
        const x = (st.stats[r.pid] = st.stats[r.pid] || { ok: 0, total: 0 });
        x.ok += r.got; x.total += r.max;
        seenPids.add(r.pid);
      }
      (r.marks || []).forEach(([ref, ok]) => {
        const i = st.wrong.indexOf(ref);
        if (ok && i >= 0) st.wrong.splice(i, 1);
        if (!ok && i < 0) st.wrong.unshift(ref);
      });
    });
    seenPids.forEach((pid) => { const k = `${test.id}:${pid}`; st.seen[k] = (st.seen[k] || 0) + 1; });
    st.wrong = st.wrong.slice(0, 120);
  }

  // Dựng lại câu hỏi từ mã trong sổ câu sai
  function wrongPages(refs) {
    const mcq = [], pages = [];
    refs.forEach((ref) => {
      const [tid, kind, a, b] = ref.split("|");
      const t = APTIS_TESTS.find((x) => x.id === tid);
      if (!t) return;
      if (kind === "g" && t.grammar[a]) {
        const [q, o, ans, why] = t.grammar[a];
        mcq.push({ ...mcqItem(blank(q), o, ans, why), ref });
      } else if (kind === "v" && t.vocab[a] && t.vocab[a].pairs[b]) {
        const v = t.vocab[a], [pr, ans] = v.pairs[b];
        const others = shuffle([...v.extra, ...v.pairs.map((x) => x[1]).filter((x) => x !== ans)]).slice(0, 2);
        const label = { synonym: "Từ đồng nghĩa với", definition: "Từ đúng với định nghĩa", sentence: "Điền vào câu", collocation: "Từ thường đi với" }[v.kind] || "Chọn từ";
        mcq.push({ ...mcqItem(`${label}: <b>${blank(pr)}</b>`, [ans, ...others], 0), ref });
      } else if (kind === "l" && t.listening.p1[a]) {
        const it = t.listening.p1[a];
        pages.push({ type: "lmcq", title: "Nghe lại", instr: "Listen and choose the correct answer.", lines: it.lines, item: { ...mcqItem(esc(it.q), it.options, it.answer, it.why), ref } });
      }
    });
    const out = [];
    for (let i = 0; i < mcq.length; i += 5) out.push({ type: "mcq", title: `Ngữ pháp & từ vựng · ${i + 1}–${Math.min(i + 5, mcq.length)}`, instr: "Choose the best answer.", items: mcq.slice(i, i + 5) });
    return [...out, ...pages];
  }

  // Tỉ lệ đúng theo dạng bài (chỉ những dạng đã làm)
  function weakness() {
    const st = store();
    return PART_LIST.map((p) => {
      const pid = `${p.comp}:${p.part}`, x = st.stats[pid];
      return x && x.total ? { ...p, pid, pct: Math.round((x.ok / x.total) * 100), total: x.total } : null;
    }).filter(Boolean).sort((a, b) => a.pct - b.pct);
  }
  // Đề nên dùng để luyện một dạng bài: đề làm ít lần nhất (ưu tiên đề hợp trình độ)
  function pickTest(pid, pool) {
    const st = store();
    const list = pool && pool.length ? pool : APTIS_TESTS;
    return list.reduce((best, t) => ((st.seen[`${t.id}:${pid}`] || 0) < (st.seen[`${best.id}:${pid}`] || 0) ? t : best), list[0]);
  }

  // ---------- Bộ máy làm bài ----------
  function runExam(opts) {
    const { test, comp, part, practice, label } = opts;
    const pages = opts.pages || buildPages(test, comp, part);
    const again = opts.again || (() => runExam(opts));
    const ans = pages.map(() => ({}));
    const draftKey = `englisheasy:aptis-draft:${test.id}:${comp}:${part || "all"}`;
    if (comp === "writing") { try { const d = JSON.parse(localStorage.getItem(draftKey)); if (d && d.length === pages.length) d.forEach((x, i) => Object.assign(ans[i], x)); } catch { /* bỏ qua */ } }
    Object.keys(plays).forEach((k) => delete plays[k]);
    const timed = !practice && !part;
    let left = timed ? COMP[comp].time * 60 : 0;
    let idx = 0, timer = null, finished = false;
    const title = label || `${COMP[comp].icon} ${COMP[comp].name} · ${test.title}${part ? " · Luyện tập" : ""}`;
    const answered = (i) => (pages[i].type === "order" ? !!ans[i].order : Object.values(ans[i]).some((v) => v !== "" && v !== undefined));

    function tick() {
      const el = $("ap-timer");
      if (!el || finished) { clearInterval(timer); return; }
      left--;
      el.textContent = `⏱ ${mmss(Math.max(left, 0))}`;
      el.classList.toggle("warn", left <= 60);
      if (left <= 0) { clearInterval(timer); alert("Hết giờ! Bài làm sẽ được nộp."); submit(); }
    }

    function render() {
      playerLines = {};
      const p = pages[idx];
      html(`
        <div class="ap-top">
          <a href="${backHref()}" class="hint">← Thoát</a>
          <b class="ap-ttl">${esc(title)}</b>
          ${timed ? `<span id="ap-timer" class="tag ap-timer">⏱ ${mmss(left)}</span>` : `<span class="tag">Không giới hạn giờ</span>`}
        </div>
        ${pages.length > 1 ? `<div class="ap-dots">${pages.map((_, i) => `<button data-go="${i}" class="${i === idx ? "cur" : ""} ${answered(i) ? "ans" : ""}" aria-label="Trang ${i + 1}">${i + 1}</button>`).join("")}</div>` : ""}
        <h2 style="margin-top:6px">${esc(p.title)}</h2>
        <p class="sub ap-instr">${esc(p.instr)}</p>
        <div class="ap-page">${renderPage(p, ans[idx], idx, { practice })}</div>
        <div class="row ap-nav">
          ${idx > 0 ? `<button class="btn secondary" id="ap-prev">← Trước</button>` : ""}
          ${idx < pages.length - 1 ? `<button class="btn" id="ap-next">Tiếp →</button>` : ""}
          <button class="btn ${idx === pages.length - 1 ? "good" : "secondary"}" id="ap-submit">✔ Nộp bài</button>
        </div>`);
      bind(p);
    }

    function bind(p) {
      const a = ans[idx];
      $view.querySelectorAll("[data-a]").forEach((el) => {
        const key = el.dataset.a;
        const update = () => {
          if (el.tagName === "SELECT") a[key] = el.value === "" ? undefined : Number(el.value);
          else if (el.type === "radio") { a[key] = Number(el.value); el.closest(".ap-opts").querySelectorAll(".ap-opt").forEach((l) => l.classList.toggle("on", l.contains(el))); }
          else {
            a[key] = el.value;
            const f = p.fields[key], n = wc(el.value), box = $view.querySelector(`[data-wc="${key}"]`);
            if (box) { box.textContent = `${n} từ · yêu cầu ${f.min}–${f.max} từ`; box.className = `ap-wc ${el.value ? (n >= f.min && n <= f.max ? "ok" : "no") : ""}`; }
            localStorage.setItem(draftKey, JSON.stringify(ans));
          }
          const dot = $view.querySelector(`[data-go="${idx}"]`);
          if (dot) dot.classList.toggle("ans", answered(idx));
        };
        el.addEventListener(el.tagName === "SELECT" || el.type === "radio" ? "change" : "input", update);
      });
      $view.querySelectorAll("[data-up],[data-down]").forEach((b) => (b.onclick = () => {
        const order = (a.order = (a.order || p.init).slice());
        const i = Number(b.dataset.up ?? b.dataset.down), j = b.dataset.up !== undefined ? i - 1 : i + 1;
        [order[i], order[j]] = [order[j], order[i]];
        render();
      }));
      $view.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => { idx = Number(b.dataset.go); render(); }));
      on("ap-prev", () => { idx--; render(); });
      on("ap-next", () => { idx++; render(); });
      on("ap-submit", () => {
        const empty = pages.filter((_, i) => !answered(i)).length;
        if (!confirm(empty ? `Còn ${empty} trang chưa làm. Bạn vẫn muốn nộp bài?` : "Nộp bài và xem kết quả?")) return;
        submit();
      });
      bindPlayers(practice ? 0 : 2, () => { if (!finished && $view.querySelector(".ap-nav")) render(); });
    }

    function submit() {
      finished = true;
      clearInterval(timer);
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      if (comp === "writing") return writingReview({ test, comp, part, pages, ans, practice, draftKey });
      const results = pages.map((p, i) => ({ p, ...gradePage(p, ans[i]) }));
      const got = results.reduce((s, r) => s + r.got, 0), max = results.reduce((s, r) => s + r.max, 0);
      record(test, results.map((r) => ({ pid: r.p.pid, got: r.got, max: r.max, marks: r.marks })));
      finish({ test, comp, part, label, score: to50(got, max), detail: `${got}/${max} câu đúng`, body: results.map((r) => `
        <details class="card" ${r.got < r.max ? "open" : ""}><summary><b>${esc(r.p.title)}</b> <span class="tag">${r.got}/${r.max}</span></summary>${r.out}</details>`).join(""),
        again });
    }

    render();
    if (timed) timer = setInterval(tick, 1000);
  }

  // Kết quả + lưu điểm
  function finish({ test, comp, part, label, score, detail, body, again }) {
    const level = toLevel(score);
    const st = store();
    const c = ctx;
    if (c && c.onDone) c.onDone(score);
    if (!part && !test.review) {
      const key = `${test.id}:${comp}`;
      st.best[key] = Math.max(st.best[key] || 0, score);
      st.history.unshift({ test: test.id, comp, score, level, date: new Date().toLocaleDateString("vi-VN") });
      st.history = st.history.slice(0, 30);
    }
    save();
    addXP(Math.round(score / 2) + 5);
    html(`
      <a href="${backHref()}" class="hint">← ${ctx ? "Lộ trình" : "Luyện thi Aptis"}</a>
      <h1>${label ? esc(label) : `${COMP[comp].icon} Kết quả: ${esc(COMP[comp].name)}`}</h1>
      <div class="card hero">
        <div>
          <p>${esc(test.title)}${part && !test.review ? " · luyện tập từng phần" : ""}</p>
          <h1 style="margin:4px 0;font-size:2.4rem">${score}<small style="font-size:1rem">/50</small></h1>
          <p>${esc(detail)}${test.review ? "" : ` · Trình độ ước tính: <b>${level}</b>`}</p>
        </div>
        <div class="ring" style="--p:${score * 2}"><div>${test.review ? `${score * 2}%` : level}<small>${test.review ? "đúng" : "ước tính"}</small></div></div>
      </div>
      <p class="hint">⚠️ Điểm và trình độ chỉ là <b>ước tính</b> để bạn tự luyện, quy đổi theo tỉ lệ câu đúng – không phải thang chấm chính thức của British Council.</p>
      ${c && c.onDone ? `<div class="status ok">✅ Đã ghi nhận bài luyện Aptis trong lộ trình hôm nay.</div>` : ""}
      ${body}
      ${!test.review && st.wrong.length ? `<p class="hint">📕 Sổ câu sai đang có <b>${st.wrong.length}</b> câu. Ôn lại ở trang Luyện thi Aptis.</p>` : ""}
      <div class="row"><button class="btn" id="again">↻ Làm lại</button><a class="btn secondary" href="${backHref()}">${backLabel()}</a></div>`);
    on("again", again);
  }

  // ---------- Viết: kiểm tra tự động + tự chấm ----------
  const CONTRACTIONS = /\b(I'm|I've|I'll|I'd|don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|couldn't|wouldn't|shouldn't|haven't|hasn't|it's|that's|we're|they're|you're|let's)\b/i;
  const LINKERS = /\b(however|therefore|in addition|moreover|firstly|secondly|finally|alternatively|although|because|as a result|for example|on the other hand|furthermore)\b/gi;
  const MAXP = { 1: 3, 2: 5, 3: 5, 4: 6 };
  function writingChecks(p, a) {
    const checks = [];
    const vals = p.fields.map((_, k) => a[k] || "");
    const inRange = (k) => { const n = wc(vals[k]); return n >= p.fields[k].min && n <= p.fields[k].max; };
    if (p.part === 1) {
      vals.forEach((v, k) => checks.push([v.trim() && inRange(k), `Câu ${k + 1}: ${v.trim() ? `${wc(v)} từ` : "bỏ trống"} (1–5 từ)`]));
      const okN = vals.filter((v, k) => v.trim() && inRange(k)).length;
      return { checks, suggest: okN >= 5 ? 3 : okN >= 3 ? 2 : okN ? 1 : 0 };
    }
    let pts = 0, tot = 0;
    const add = (ok, text) => { checks.push([ok, text]); tot++; if (ok) pts++; };
    vals.forEach((v, k) => {
      const f = p.fields[k], n = wc(v);
      const name = f.label ? f.label.replace(/^\S+\s/, "") : p.fields.length > 1 ? `Câu trả lời ${k + 1}` : "Bài viết";
      add(n >= f.min && n <= f.max, `${name}: ${n} từ (yêu cầu ${f.min}–${f.max})`);
      // Mỗi câu bắt đầu bằng chữ hoa; bài ngắn (không phải email) phải kết thúc bằng dấu câu
      const sents = v.trim().split(/[.!?]+\s+|\n+/).map((x) => x.trim().replace(/^["'“(]/, "")).filter(Boolean);
      const capsOk = sents.length > 0 && sents.every((x) => /^[A-Z0-9]/.test(x));
      add(capsOk && (f.kind || /[.!?]["”']?$/.test(v.trim())), `${name}: viết hoa đầu câu${f.kind ? "" : " và có dấu chấm cuối câu"}`);
      if (f.kind === "formal") {
        add(/^\s*Dear\b/i.test(v), "Email trang trọng mở đầu bằng “Dear ...”");
        add(/Yours (faithfully|sincerely)|Kind regards|Best regards/i.test(v), "Kết thúc trang trọng (Yours faithfully / Yours sincerely)");
        add(v.trim() && !CONTRACTIONS.test(v), "Không dùng dạng viết tắt (I'm, don't, can't...)");
        add((v.match(LINKERS) || []).length >= 3, `Dùng từ nối (however, therefore, in addition...): ${(v.match(LINKERS) || []).length} lần`);
        add(v.split(/\n\s*\n|\n/).filter((x) => x.trim()).length >= 4, "Chia đoạn rõ ràng (lời chào, các đoạn nội dung, lời kết)");
      } else if (f.kind === "informal") {
        add(/^\s*(Hi|Hello|Hey|Dear)\b/i.test(v), "Email thân mật mở đầu bằng “Hi/Hello + tên”");
      } else if (p.part === 3) {
        add(/\b(because|so|since|as|for example|but|however)\b/i.test(v), `${name}: có lý do hoặc ví dụ (because, so, for example...)`);
      }
    });
    const ratio = tot ? pts / tot : 0;
    const any = vals.some((v) => v.trim());
    return { checks, suggest: any ? Math.max(1, Math.round(ratio * (MAXP[p.part] - 1))) : 0 };
  }
  const RUBRIC = {
    0: "Không viết / lạc đề",
    1: "Rất ít nội dung, nhiều lỗi làm khó hiểu",
    2: "Trả lời một phần, câu đơn giản, còn nhiều lỗi",
    3: "Trả lời đúng yêu cầu, câu đơn giản, có lỗi nhưng vẫn hiểu được",
    4: "Đầy đủ ý, có lý do/ví dụ, từ vựng phù hợp, ít lỗi",
    5: "Mạch lạc, từ vựng và cấu trúc đa dạng, rất ít lỗi",
    6: "Văn phong đúng (trang trọng/thân mật), lập luận chặt chẽ, gần như không lỗi",
  };

  function writingReview({ test, comp, part, pages, ans, practice, draftKey }) {
    const res = pages.map((p, i) => ({ p, a: ans[i], ...writingChecks(p, ans[i]) }));
    html(`
      <a href="${backHref()}" class="hint">← Luyện thi Aptis</a>
      <h1>✍️ Chấm bài Viết · ${esc(test.title)}</h1>
      <p class="sub">Phần Viết thật do giám khảo chấm. Ở đây app <b>kiểm tra tự động</b> (số từ, bố cục, văn phong) và gợi ý điểm. Hãy so bài của bạn với <b>bài mẫu</b>, rồi tự điều chỉnh điểm cho trung thực.</p>
      ${res.map((r, i) => `
        <div class="card">
          <h2 style="margin-top:0">${esc(r.p.title)}</h2>
          ${r.p.fields.map((f, k) => `
            <div class="ap-wrev">
              ${f.label ? `<b>${f.label}</b>` : f.q ? `<div class="hint">${f.who ? `${esc(f.who)}: ` : ""}${esc(f.q)}</div>` : ""}
              <div class="ap-cols">
                <div><div class="hint">Bài của bạn</div><div class="ap-mine">${r.a[k] ? nl2br(r.a[k]) : "<i>(bỏ trống)</i>"}</div></div>
                <div><div class="hint">Bài mẫu <button class="btn secondary small" data-say="${i}-${k}">🔊</button></div><div class="ap-sample">${enPara(f.sample)}</div></div>
              </div>
            </div>`).join("")}
          <div class="ap-checks">${r.checks.map(([ok, t]) => `<div class="ap-rev ${ok ? "ok" : "no"}">${mark(ok)} ${esc(t)}</div>`).join("")}</div>
          <div class="ap-match"><span class="ap-left"><b>Tự chấm phần ${r.p.part}</b> <span class="hint">(gợi ý: ${r.suggest}/${MAXP[r.p.part]})</span></span>
            <select class="ap-sel wide" data-rate="${i}">${Array.from({ length: MAXP[r.p.part] + 1 }, (_, s) => `<option value="${s}" ${s === r.suggest ? "selected" : ""}>${s} – ${RUBRIC[s]}</option>`).join("")}</select></div>
        </div>`).join("")}
      <details class="card"><summary><b>💬 Mẫu câu hữu ích</b></summary>
        <p><b>Email trang trọng:</b> ${APTIS_INFO.phrases.formal.map(enHTML).join(" · ")}</p>
        <p><b>Email thân mật:</b> ${APTIS_INFO.phrases.informal.map(enHTML).join(" · ")}</p>
        <p><b>Nêu ý kiến:</b> ${APTIS_INFO.phrases.opinion.map(enHTML).join(" · ")}</p>
      </details>
      <div class="row"><button class="btn good" id="ap-score">📊 Tính điểm</button><button class="btn secondary" id="ap-edit">✏️ Sửa bài</button></div>`);
    $view.querySelectorAll("[data-say]").forEach((b) => (b.onclick = () => { const [i, k] = b.dataset.say.split("-").map(Number); speakLines([["W", res[i].p.fields[k].sample]]); }));
    on("ap-edit", () => runExam({ test, comp, part, practice }));
    on("ap-score", () => {
      let got = 0, max = 0;
      const parts = [];
      $view.querySelectorAll("[data-rate]").forEach((s) => {
        const pg = res[Number(s.dataset.rate)].p, m = MAXP[pg.part];
        got += Number(s.value); max += m;
        parts.push({ pid: pg.pid, got: Number(s.value), max: m });
      });
      record(test, parts);
      localStorage.removeItem(draftKey);
      finish({ test, comp, part, score: to50(got, max), detail: `Tự chấm ${got}/${max} điểm`,
        body: `<div class="card hint">Mẹo: viết lại bài sau 1–2 ngày, cố dùng thêm 2–3 cấu trúc từ bài mẫu. Đó là cách tiến bộ nhanh nhất ở kỹ năng Viết.</div>`,
        again: () => runExam({ test, comp, part, practice }) });
    });
  }

  // ---------- Nói: ghi âm theo thời gian như thi thật ----------
  function speakingSteps(test, part) {
    const s = test.speaking, steps = [];
    const want = (p) => !part || part === p;
    if (want("p1")) s.p1.forEach(([q, sample], k) => steps.push({ part: 1, title: `Phần 1 – Câu ${k + 1}/3`, qs: [q], prep: 0, time: 30, sample }));
    if (want("p2")) s.p2.qs.forEach(([q, sample], k) => steps.push({ part: 2, title: `Phần 2 – Câu ${k + 1}/3`, pics: [s.p2.pic], qs: [q], prep: 0, time: 45, sample }));
    if (want("p3")) s.p3.qs.forEach(([q, sample], k) => steps.push({ part: 3, title: `Phần 3 – Câu ${k + 1}/3`, pics: s.p3.pics, qs: [q], prep: 0, time: 45, sample }));
    if (want("p4")) steps.push({ part: 4, title: "Phần 4 – Bài nói dài", pics: [s.p4.pic], qs: s.p4.qs, prep: 60, time: 120, sample: s.p4.sample });
    return steps;
  }

  function runSpeaking({ test, part, practice }) {
    const steps = speakingSteps(test, part);
    const recs = steps.map(() => ({ url: null, text: "" }));
    let stream = null, i = -1, timer = null;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const stopAll = () => { clearInterval(timer); if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
    const alive = () => !!$("sp-stage");

    function intro() {
      html(`
        <a href="${backHref()}" class="hint">← Thoát</a>
        <h1>🎤 Nói · ${esc(test.title)}${part ? " · Luyện tập" : ""}</h1>
        <div class="card" id="sp-stage">
          <p>Bài nói gồm <b>${steps.length} câu hỏi</b>. Mỗi câu được đọc to; ${steps.some((s) => s.prep) ? "phần 4 có 1 phút chuẩn bị, " : ""}sau đó đồng hồ đếm ngược thời gian nói (30 giây, 45 giây hoặc 2 phút).</p>
          <p>App sẽ <b>ghi âm</b> để bạn nghe lại và so với bài mẫu. ${SR ? "Trên Chrome/Edge, app còn chép lại lời bạn nói." : ""}</p>
          <p class="hint">🎧 Nên dùng tai nghe có micro và ngồi ở chỗ yên tĩnh.</p>
          <button class="btn" id="sp-start">🎙 Cho phép micro & bắt đầu</button>
          <button class="btn secondary" id="sp-nomic">Luyện không ghi âm</button>
        </div>`);
      on("sp-start", async () => {
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { alert("Không dùng được micro. Bạn vẫn có thể luyện với đồng hồ đếm giờ."); }
        next();
      });
      on("sp-nomic", next);
    }

    function stage(step, phase, secs) {
      return `
        <div class="ap-top"><a href="${backHref()}" class="hint" id="sp-quit">← Thoát</a><b class="ap-ttl">🎤 ${esc(step.title)}</b><span class="tag">${i + 1}/${steps.length}</span></div>
        <div class="progress"><div style="width:${(i / steps.length) * 100}%"></div></div>
        ${step.pics ? `<div class="grid-2">${step.pics.map((p) => `<div class="card ap-pic"><div class="ap-emoji">${p.emoji}</div><div class="hint">${esc(p.desc)}</div></div>`).join("")}</div>` : ""}
        <div class="card" id="sp-stage">
          ${step.qs.map((q, k) => `<p class="ap-q">${step.qs.length > 1 ? `${k + 1}. ` : ""}${enHTML(q)}</p>`).join("")}
          <div class="sp-clock ${phase}"><div class="sp-phase">${phase === "prep" ? "⏳ Chuẩn bị" : phase === "rec" ? "🔴 Đang nói" : "🔊 Nghe câu hỏi"}</div><div class="sp-time" id="sp-time">${mmss(secs)}</div></div>
          <div class="row" style="justify-content:center">
            ${phase === "prep" ? `<button class="btn" id="sp-skip">Bắt đầu nói ngay →</button>` : ""}
            ${phase === "listen" ? `<button class="btn secondary small" id="sp-skip">Bỏ qua →</button>` : ""}
            ${phase === "rec" ? `<button class="btn secondary" id="sp-stop">⏹ Xong câu này</button>` : ""}
          </div>
          ${phase === "rec" && SR ? `<p class="hint" id="sp-live" style="text-align:center"></p>` : ""}
        </div>`;
    }

    function countdown(secs, onDone) {
      let left = secs;
      clearInterval(timer);
      timer = setInterval(() => {
        if (!alive()) { stopAll(); return; }
        left--;
        const el = $("sp-time"); if (el) el.textContent = mmss(Math.max(left, 0));
        if (left <= 0) { clearInterval(timer); onDone(); }
      }, 1000);
    }

    function next() {
      i++;
      if (i >= steps.length) { stopAll(); return review(); }
      const step = steps[i];
      html(stage(step, "listen", step.prep || step.time));
      $("sp-quit").onclick = () => { stopAll(); if ("speechSynthesis" in window) speechSynthesis.cancel(); };
      const go = () => {
        if (!alive()) return;
        if (step.prep) {
          html(stage(step, "prep", step.prep));
          $("sp-quit").onclick = stopAll;
          on("sp-skip", () => { clearInterval(timer); record(step); });
          countdown(step.prep, () => record(step));
        } else record(step);
      };
      // Đọc câu hỏi; phòng khi trình duyệt không báo đọc xong thì tự chuyển sau một lúc
      let started = false;
      const go1 = () => { if (!started) { started = true; go(); } };
      on("sp-skip", go1);
      if ("speechSynthesis" in window) {
        speakLines(step.qs.map((q) => ["N", q]), go1);
        setTimeout(go1, 2500 + step.qs.join(" ").split(" ").length * 450);
      } else go1();
    }

    function record(step) {
      if (!alive()) return;
      html(stage(step, "rec", step.time));
      $("sp-quit").onclick = stopAll;
      const rec = recs[i];
      let mr = null, chunks = [], sr = null, done = false;
      if (stream && window.MediaRecorder) {
        try {
          mr = new MediaRecorder(stream);
          mr.ondataavailable = (e) => chunks.push(e.data);
          mr.onstop = () => { rec.url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || "audio/webm" })); };
          mr.start();
        } catch { mr = null; }
      }
      if (SR && stream) {
        try {
          sr = new SR(); sr.lang = "en-US"; sr.continuous = true; sr.interimResults = false;
          sr.onresult = (e) => { for (let k = e.resultIndex; k < e.results.length; k++) if (e.results[k].isFinal) rec.text += e.results[k][0].transcript + " "; const l = $("sp-live"); if (l) l.textContent = `Đã nghe được ${wc(rec.text)} từ`; };
          sr.onend = () => { if (!done) try { sr.start(); } catch { /* bỏ qua */ } };
          sr.start();
        } catch { sr = null; }
      }
      const end = () => {
        if (done) return;
        done = true;
        clearInterval(timer);
        if (mr && mr.state !== "inactive") mr.stop();
        if (sr) try { sr.stop(); } catch { /* bỏ qua */ }
        setTimeout(next, 400);
      };
      on("sp-stop", end);
      countdown(step.time, end);
    }

    const SP_RUBRIC = {
      0: "Không trả lời",
      1: "Chỉ vài từ, rất khó hiểu",
      2: "Câu ngắn, ngập ngừng nhiều, nhiều lỗi",
      3: "Trả lời đúng ý bằng câu đơn giản, còn lỗi",
      4: "Đủ ý, có lý do/ví dụ, khá trôi chảy, ít lỗi",
      5: "Trôi chảy, từ vựng đa dạng, phát âm rõ",
      6: "Lập luận mạch lạc, tự nhiên, dùng cấu trúc phức tạp chính xác",
    };
    const SPMAX = { 1: 5, 2: 5, 3: 5, 4: 6 };

    function review() {
      const parts = [...new Set(steps.map((s) => s.part))];
      html(`
        <a href="${backHref()}" class="hint">← Luyện thi Aptis</a>
        <h1>🎤 Nghe lại & tự chấm · ${esc(test.title)}</h1>
        <p class="sub">Nghe lại bài nói của bạn, so với <b>câu trả lời mẫu</b> (chạm vào từ để dịch, bấm 🔊 để nghe). Sau đó tự chấm từng phần thật trung thực.</p>
        ${steps.map((s, k) => `
          <div class="card">
            <span class="tag">${esc(s.title)}</span>
            ${s.qs.map((q) => `<p class="ap-q">${enHTML(q)}</p>`).join("")}
            ${recs[k].url ? `<audio controls src="${recs[k].url}"></audio>` : `<p class="hint">(không có bản ghi âm)</p>`}
            ${recs[k].text ? `<p class="hint">📝 App nghe được (${wc(recs[k].text)} từ): “${esc(recs[k].text.trim())}”</p>` : ""}
            <details><summary><b>💡 Câu trả lời mẫu</b> <button class="btn secondary small" data-say="${k}">🔊</button></summary><div class="ap-sample">${enPara(s.sample)}</div></details>
          </div>`).join("")}
        <details class="card"><summary><b>💬 Mẫu câu hữu ích</b></summary>
          <p><b>Mô tả tranh:</b> ${APTIS_INFO.phrases.describe.map(enHTML).join(" · ")}</p>
          <p><b>So sánh:</b> ${APTIS_INFO.phrases.compare.map(enHTML).join(" · ")}</p>
          <p><b>Nêu ý kiến:</b> ${APTIS_INFO.phrases.opinion.map(enHTML).join(" · ")}</p>
        </details>
        <div class="card">
          <b>Tự chấm</b>
          ${parts.map((pt) => `<div class="ap-match"><span class="ap-left">Phần ${pt}</span>
            <select class="ap-sel wide" data-rate="${pt}">${Array.from({ length: SPMAX[pt] + 1 }, (_, s) => `<option value="${s}" ${s === 3 ? "selected" : ""}>${s} – ${SP_RUBRIC[s]}</option>`).join("")}</select></div>`).join("")}
        </div>
        <div class="row"><button class="btn good" id="ap-score">📊 Tính điểm</button></div>`);
      $view.querySelectorAll("[data-say]").forEach((b) => (b.onclick = (e) => { e.preventDefault(); speakLines([["W", steps[Number(b.dataset.say)].sample]]); }));
      on("ap-score", () => {
        let got = 0, max = 0;
        const parts = [];
        $view.querySelectorAll("[data-rate]").forEach((s) => {
          const pt = Number(s.dataset.rate);
          got += Number(s.value); max += SPMAX[pt];
          parts.push({ pid: `speaking:p${pt}`, got: Number(s.value), max: SPMAX[pt] });
        });
        record(test, parts);
        finish({ test, comp: "speaking", part, score: to50(got, max), detail: `Tự chấm ${got}/${max} điểm`,
          body: `<div class="card hint">Mẹo: ghi âm lại cùng một câu hỏi 2–3 lần, mỗi lần thêm một ý hoặc một cấu trúc mới từ câu trả lời mẫu.</div>`,
          again: () => runSpeaking({ test, part, practice }) });
      });
    }
    intro();
  }

  // ---------- Trang chính Luyện thi Aptis ----------
  const PART_LIST = [
    { comp: "gv", part: "grammar", name: "Ngữ pháp (25 câu)" },
    { comp: "gv", part: "vocab", name: "Từ vựng (5 nhóm)" },
    { comp: "reading", part: "p1", name: "Đọc 1 – Hiểu câu" },
    { comp: "reading", part: "p2", name: "Đọc 2 – Sắp xếp câu" },
    { comp: "reading", part: "p3", name: "Đọc 3 – Nối ý kiến" },
    { comp: "reading", part: "p4", name: "Đọc 4 – Chọn tiêu đề" },
    { comp: "listening", part: "p1", name: "Nghe 1 – Thông tin" },
    { comp: "listening", part: "p2", name: "Nghe 2 – Nối thông tin" },
    { comp: "listening", part: "p3", name: "Nghe 3 – Ý kiến" },
    { comp: "listening", part: "p4", name: "Nghe 4 – Bài nói dài" },
    { comp: "writing", part: "p1", name: "Viết 1 – Trả lời ngắn" },
    { comp: "writing", part: "p2", name: "Viết 2 – Biểu mẫu" },
    { comp: "writing", part: "p3", name: "Viết 3 – Trò chuyện" },
    { comp: "writing", part: "p4", name: "Viết 4 – Email" },
    { comp: "speaking", part: "p1", name: "Nói 1 – Cá nhân" },
    { comp: "speaking", part: "p2", name: "Nói 2 – Mô tả tranh" },
    { comp: "speaking", part: "p3", name: "Nói 3 – So sánh tranh" },
    { comp: "speaking", part: "p4", name: "Nói 4 – Bài nói dài" },
  ];
  let practiceTest = 0;

  function start(test, comp, part, practice) {
    if (comp === "speaking") return runSpeaking({ test, part, practice });
    return runExam({ test, comp, part, practice });
  }

  // Nhóm đề theo độ khó
  const GROUPS = [
    { name: "🌱 Cơ bản (A2–B1)", ids: ["t1", "t2"] },
    { name: "🌿 Trung cấp (B1–B2)", ids: ["t3", "t4"] },
    { name: "🌳 Nâng cao (B2–C2) · luyện cho Aptis Advanced", ids: ["t5"] },
  ];
  const testGroups = () => {
    const used = new Set(GROUPS.flatMap((g) => g.ids));
    const gs = GROUPS.map((g) => ({ ...g, tests: g.ids.map((id) => APTIS_TESTS.findIndex((t) => t.id === id)).filter((i) => i >= 0) })).filter((g) => g.tests.length);
    const rest = APTIS_TESTS.map((t, i) => (used.has(t.id) ? -1 : i)).filter((i) => i >= 0);
    if (rest.length) gs.push({ name: "📚 Đề khác", tests: rest });
    return gs;
  };

  function weakPanel(st) {
    const w = weakness();
    if (!w.length && !st.wrong.length) return `
      <h2>📊 Điểm mạnh – điểm yếu</h2>
      <div class="card hint">Làm vài bài thi hoặc bài luyện, app sẽ thống kê tỉ lệ đúng theo từng dạng bài và gợi ý dạng bạn cần ôn nhất.</div>`;
    const weak = w.filter((x) => x.pct < 70).slice(0, 3);
    const color = (p) => (p >= 80 ? "good" : p >= 60 ? "mid" : "bad");
    return `
      <h2>📊 Điểm mạnh – điểm yếu</h2>
      ${weak.length ? `<div class="card notice">
        <b>🎯 Nên ôn trước:</b>
        ${weak.map((x) => `<div class="ap-match"><span class="ap-left">${COMP[x.comp].icon} ${esc(x.name)} <span class="tag">${x.pct}% đúng</span></span>
          <button class="btn small" data-weak="${x.pid}">Luyện ngay →</button></div>`).join("")}
      </div>` : w.length ? `<div class="status ok">👏 Mọi dạng bài đã làm đều đạt từ 70% trở lên. Hãy thử đề khó hơn!</div>` : ""}
      ${w.length ? `<details class="card"><summary><b>Tỉ lệ đúng theo dạng bài</b> <span class="hint">(${w.length}/${PART_LIST.length} dạng đã làm)</span></summary>
        ${w.map((x) => `<div class="ap-bar"><span>${COMP[x.comp].icon} ${esc(x.name)}</span><div class="ap-barbox"><div class="${color(x.pct)}" style="width:${x.pct}%"></div></div><b>${x.pct}%</b></div>`).join("")}
        <p class="hint" style="margin-bottom:0">Viết và Nói tính theo điểm bạn tự chấm. Dạng bài dưới 70% sẽ được gợi ý luyện lại.</p>
      </details>` : ""}
      ${st.wrong.length ? `<div class="card row" style="justify-content:space-between">
        <span>📕 <b>Sổ câu sai:</b> ${st.wrong.length} câu ngữ pháp, từ vựng và nghe bạn từng làm sai. Làm đúng thì câu sẽ được gạch khỏi sổ.</span>
        <button class="btn" id="ap-wrong">Ôn ${Math.min(st.wrong.length, 15)} câu sai →</button></div>` : ""}`;
  }

  function reviewWrong() {
    const st = store();
    const refs = st.wrong.slice(0, 15);
    const pages = wrongPages(refs);
    if (!pages.length) return aptisHome();
    const test = { id: "review", title: "Sổ câu sai", review: true };
    runExam({ test, comp: "gv", part: "review", practice: true, pages, label: "📕 Ôn câu sai", again: reviewWrong });
  }

  function aptisHome() {
    ctx = null;
    const st = store();
    const comps = APTIS_INFO.components;
    html(`
      <div class="card hero">
        <div>
          <h1>🏅 Luyện thi Aptis</h1>
          <p>Đề thi thử theo đúng định dạng Aptis General: Ngữ pháp & Từ vựng, Đọc, Nghe, Viết, Nói. Có đồng hồ, chấm điểm thang 0–50 và trình độ ước tính.</p>
          <a class="btn" href="#" id="ap-quick">Làm Đề số 1 – Ngữ pháp & Từ vựng →</a>
        </div>
        <div style="font-size:4rem">🏅</div>
      </div>

      ${weakPanel(st)}

      <h2>📋 Cấu trúc bài thi</h2>
      <div class="card table-wrap"><table class="gtable">
        <thead><tr><th>Phần thi</th><th>Thời gian</th><th>Nội dung</th></tr></thead>
        <tbody>${comps.map((c) => `<tr><td><b>${c.icon} ${esc(c.name)}</b><div class="hint">${esc(c.en)}</div></td><td>${c.time} phút</td>
          <td>${c.parts.map((p) => `<div><b>${esc(p.name)}</b> <span class="tag">${esc(p.level)}</span><div class="hint">${esc(p.desc)}</div></div>`).join("")}${c.note ? `<div class="hint">ℹ️ ${esc(c.note)}</div>` : ""}</td></tr>`).join("")}</tbody>
      </table></div>
      <p class="hint">Mỗi kỹ năng được chấm trên thang 0–50 và quy ra trình độ CEFR (A0 → C). Định dạng có thể thay đổi – hãy xem trang chính thức của British Council trước khi đi thi.</p>

      <h2>📝 Đề thi thử (có tính giờ)</h2>
      <p class="hint">Độ khó tăng dần theo số đề. Mới bắt đầu thì làm Đề 1–2; muốn đạt B2 trở lên thì luyện Đề 3–5.</p>
      ${testGroups().map((g) => `<h3 class="ap-group">${g.name}</h3>${g.tests.map((ti) => APTIS_TESTS[ti]).map((t) => [t, APTIS_TESTS.indexOf(t)]).map(([t, ti]) => `
        <div class="card">
          <div class="row" style="justify-content:space-between"><b>${esc(t.title)} ${t.level ? `<span class="tag">${esc(t.level)}</span>` : ""}</b><span class="hint">${esc(t.theme)}</span></div>
          <div class="ap-comps">${comps.map((c) => {
            const best = st.best[`${t.id}:${c.id}`];
            return `<button class="ap-comp" data-test="${ti}" data-comp="${c.id}">
              <span class="ap-ci">${c.icon}</span><b>${esc(c.name)}</b><span class="hint">${c.time} phút</span>
              <span class="tag ${best !== undefined ? "done" : ""}">${best !== undefined ? `${best}/50 · ${toLevel(best)}` : "Chưa làm"}</span></button>`;
          }).join("")}</div>
        </div>`).join("")}`).join("")}

      <h2>🎯 Luyện từng dạng bài (không tính giờ)</h2>
      <div class="chips"><span class="hint" style="align-self:center">Lấy câu hỏi từ:</span>${APTIS_TESTS.map((t, i) => `<button class="chip ${i === practiceTest ? "active" : ""}" data-ptest="${i}">${esc(t.title)}</button>`).join("")}</div>
      ${comps.map((c) => `
        <div class="ap-prow"><span class="ap-plabel">${c.icon} ${esc(c.name)}</span>
          <div class="chips" style="margin:0">${PART_LIST.filter((p) => p.comp === c.id).map((p) => `<button class="chip" data-pcomp="${p.comp}" data-ppart="${p.part}">${esc(p.name)}</button>`).join("")}</div></div>`).join("")}
      <p class="hint">Ở chế độ luyện tập: nghe bao nhiêu lần cũng được, xem lời thoại và giải thích sau khi nộp bài.</p>

      <h2>💡 Chiến lược làm bài</h2>
      ${comps.map((c) => `
        <details class="card"><summary><b>${c.icon} ${esc(c.name)}</b></summary>
          <ul class="notes">${APTIS_INFO.tips[c.id].map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </details>`).join("")}

      ${st.history.length ? `
        <h2>📈 Kết quả gần đây</h2>
        <div class="card">${st.history.slice(0, 8).map((h) => {
          const t = APTIS_TESTS.find((x) => x.id === h.test);
          return `<div class="ap-match"><span class="ap-left">${COMP[h.comp].icon} ${esc(COMP[h.comp].name)} · ${esc(t ? t.title : h.test)} <span class="hint">${esc(h.date)}</span></span><span class="tag">${h.score}/50 · ${h.level}</span></div>`;
        }).join("")}</div>` : ""}

      <h2>🔗 Tài liệu tham khảo thêm</h2>
      ${APTIS_INFO.sources.map((s) => `
        <div class="card lib-item"><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a><span class="hint">${esc(s.note)}</span></div>`).join("")}
      <p class="hint">Các đề trong EnglishEasy do ứng dụng tự soạn theo định dạng bài thi, không sao chép từ các trang trên. Điểm số chỉ mang tính ước tính.</p>`);

    on("ap-quick", (e) => { e.preventDefault(); start(APTIS_TESTS[0], "gv"); });
    $view.querySelectorAll("[data-comp]").forEach((b) => (b.onclick = () => {
      const t = APTIS_TESTS[Number(b.dataset.test)], c = COMP[b.dataset.comp];
      if (!confirm(`${c.icon} ${c.name} · ${t.title}\n\nThời gian: ${c.time} phút${c.id === "listening" ? " · mỗi đoạn nghe tối đa 2 lần" : ""}.\nBắt đầu làm bài?`)) return;
      start(t, c.id);
    }));
    $view.querySelectorAll("[data-ptest]").forEach((b) => (b.onclick = () => { practiceTest = Number(b.dataset.ptest); aptisHome(); }));
    $view.querySelectorAll("[data-pcomp]").forEach((b) => (b.onclick = () => start(APTIS_TESTS[practiceTest], b.dataset.pcomp, b.dataset.ppart, true)));
    $view.querySelectorAll("[data-weak]").forEach((b) => (b.onclick = () => {
      const [comp, part] = b.dataset.weak.split(":");
      start(pickTest(b.dataset.weak), comp, part, true);
    }));
    on("ap-wrong", reviewWrong);
  }

  // ---------- Dùng cho Lộ trình ----------
  // Đề phù hợp với từng trình độ của lộ trình
  const LEVEL_TESTS = { A2: ["t1", "t2"], B1: ["t2", "t3", "t1"], B2: ["t4", "t3", "t5"], C1: ["t5", "t4", "t3"] };
  // Thứ tự xoay vòng các dạng bài: đổi kỹ năng mỗi ngày
  const ROTATION = ["gv:grammar", "reading:p1", "listening:p1", "writing:p1", "speaking:p1", "gv:vocab", "reading:p2", "listening:p2", "writing:p2", "speaking:p2",
    "reading:p3", "listening:p3", "writing:p3", "speaking:p3", "reading:p4", "listening:p4", "writing:p4", "speaking:p4"];
  const PART_MIN = { "gv:grammar": 10, "gv:vocab": 6, "reading:p1": 4, "reading:p2": 6, "reading:p3": 8, "reading:p4": 10, "listening:p1": 10, "listening:p2": 6, "listening:p3": 5, "listening:p4": 8,
    "writing:p1": 4, "writing:p2": 5, "writing:p3": 10, "writing:p4": 20, "speaking:p1": 4, "speaking:p2": 5, "speaking:p3": 5, "speaking:p4": 6 };

  // Bài Aptis thứ n trong lộ trình (n đếm từ 0)
  function planTask(level, n) {
    const ids = (LEVEL_TESTS[level] || ["t1", "t2"]).filter((id) => APTIS_TESTS.some((t) => t.id === id));
    const pid = ROTATION[n % ROTATION.length];
    // đổi đề mỗi ngày; sang vòng mới thì lệch 1 đề để mỗi dạng bài được làm với đề khác
    const testId = ids[(n + Math.floor(n / ROTATION.length)) % ids.length];
    const t = APTIS_TESTS.find((x) => x.id === testId);
    const p = PART_LIST.find((x) => `${x.comp}:${x.part}` === pid);
    return { pid, testId, min: PART_MIN[pid], title: `Aptis: ${p.name}`, sub: `${COMP[p.comp].icon} ${COMP[p.comp].name} · ${t.title}${t.level ? ` (${t.level})` : ""} · luyện không tính giờ` };
  }
  // Mở một bài luyện Aptis từ Lộ trình; onDone(score) được gọi khi nộp bài
  function startFromPlan({ testId, pid, back, onDone }) {
    const test = APTIS_TESTS.find((t) => t.id === testId) || APTIS_TESTS[0];
    const [comp, part] = pid.split(":");
    ctx = { back, onDone };
    start(test, comp, part, true);
  }
  // Dạng bài yếu nhất (để gợi ý ở trang chủ)
  const weakest = () => { const w = weakness().filter((x) => x.pct < 70); return w[0] || null; };

  return { views: { aptis: aptisHome }, planTask, startFromPlan, weakest, wrongCount: () => store().wrong.length };
}
