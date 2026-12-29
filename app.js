(() => {
  "use strict";

  const STORAGE_KEY = "rti_drafter_india_v1";

  const APPEAL_GROUND_TEXT = {
    "no-reply":
      "No reply or information was received from the PIO within the statutory 30-day period prescribed under Section 7(1) of the RTI Act, 2005, amounting to a deemed refusal under Section 7(2).",
    incomplete:
      "The information supplied by the PIO is incomplete, misleading, or evasive and fails to address the specific records requested in my original RTI application.",
    "wrong-exemption":
      "The PIO has rejected the request by citing exemption clause(s) without demonstrating how the exemption applies to the specific record sought or considering severability under Section 10(1).",
    "excess-fee":
      "The PIO has demanded an unreasonable or excessive additional fee not consistent with the prescribed RTI (Regulation of Fee and Cost) Rules."
  };

  const todayISO = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const formatDateIndian = (iso) => {
    if (!iso) return "[Date]";
    const [y, m, d] = iso.split("-");
    if (!y || !m || !d) return iso;
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1]} ${y}`;
  };

  const addDaysISO = (iso, days) => {
    if (!iso) return "";
    const dt = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(dt.getTime())) return "";
    dt.setDate(dt.getDate() + days);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const defaultState = () => ({
    type: "application",
    templateId: "civic-road",
    jurisdiction: "central",
    applicationDate: todayISO(),
    applicantName: "",
    applicantPhone: "",
    applicantAddress: "",
    applicantEmail: "",
    citizenshipNote: "yes",
    pioDesignation: "Public Information Officer (PIO)",
    departmentName: "Public Works Department / Municipal Corporation",
    pioAddress: "",
    origRtiDate: "",
    origDispatchNo: "",
    origPioName: "",
    replyDate: "",
    appealGround: "no-reply",
    urgencyReason: "",
    subjectLine: "Information regarding road construction / repair work in [Area / Ward Name]",
    contextNote:
      "Pertaining to road laying / resurfacing / pothole repair works carried out or sanctioned on [Road Name, Ward No.] between [Start Month/Year] and [End Month/Year].",
    questions: [
      "Provide a certified copy of the work order, sanctioned estimate, and bill of quantities (BOQ) for the above road work.",
      "Provide the name and registration details of the contractor awarded the work, the contract value, stipulated date of completion, and actual date of completion.",
      "Provide the defect liability / maintenance period stipulated in the contract agreement.",
      "Provide certified copies of the quality inspection / lab test reports and measurement book (MB) entries certifying the completed work.",
      "Provide the total amount paid to the contractor till date and copies of running/final bills cleared."
    ],
    includeInspection: false,
    isBpl: false,
    feeAmount: "10",
    feeMode: "IPO",
    feeInstrumentNo: "",
    feePayableTo: "",
    bplCardNo: "",
    deliveryMode: "Certified photocopies sent by Speed Post / Registered Post",
    enclosures: "",
    calcStartDate: todayISO()
  });

  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  };

  let state = loadState();
  let saveTimer = null;

  const $ = (id) => document.getElementById(id);

  const els = {
    segBtns: Array.from(document.querySelectorAll(".seg-btn")),
    templateSelect: $("templateSelect"),
    jurisdiction: $("jurisdiction"),
    applicationDate: $("applicationDate"),
    applicantName: $("applicantName"),
    applicantPhone: $("applicantPhone"),
    applicantAddress: $("applicantAddress"),
    applicantEmail: $("applicantEmail"),
    citizenshipNote: $("citizenshipNote"),
    recipientHeading: $("recipientHeading"),
    pioDesignation: $("pioDesignation"),
    departmentName: $("departmentName"),
    pioAddress: $("pioAddress"),
    appealFields: $("appealFields"),
    origRtiDate: $("origRtiDate"),
    origDispatchNo: $("origDispatchNo"),
    origPioName: $("origPioName"),
    replyDate: $("replyDate"),
    appealGround: $("appealGround"),
    lifeLibertyFields: $("lifeLibertyFields"),
    urgencyReason: $("urgencyReason"),
    subjectLine: $("subjectLine"),
    contextNote: $("contextNote"),
    questionsList: $("questionsList"),
    btnAddQuestion: $("btnAddQuestion"),
    includeInspection: $("includeInspection"),
    linterBox: $("linterBox"),
    wordCounter: $("wordCounter"),
    feeCard: $("feeCard"),
    isBpl: $("isBpl"),
    feeDetails: $("feeDetails"),
    feeAmount: $("feeAmount"),
    feeMode: $("feeMode"),
    feeInstrumentNo: $("feeInstrumentNo"),
    feePayableTo: $("feePayableTo"),
    bplDetails: $("bplDetails"),
    bplCardNo: $("bplCardNo"),
    deliveryMode: $("deliveryMode"),
    enclosures: $("enclosures"),
    letterPreview: $("letterPreview"),
    autosaveBadge: $("autosaveBadge"),
    guideCard: $("guideCard"),
    btnToggleGuide: $("btnToggleGuide"),
    btnCloseGuide: $("btnCloseGuide"),
    calcStartDate: $("calcStartDate"),
    timelineResults: $("timelineResults"),
    btnCopyText: $("btnCopyText"),
    btnDownloadTxt: $("btnDownloadTxt"),
    btnDownloadMd: $("btnDownloadMd"),
    btnPrint: $("btnPrint"),
    btnPrintTop: $("btnPrintTop"),
    btnReset: $("btnReset"),
    toast: $("toast")
  };

  let toastTimer = null;
  const showToast = (msg) => {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2200);
  };

  const persist = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        els.autosaveBadge.textContent = "Saved locally";
      } catch {
        els.autosaveBadge.textContent = "Unsaved";
      }
    }, 150);
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const valOrPlaceholder = (val, placeholder) =>
    val && val.trim()
      ? escapeHtml(val.trim())
      : `<span class="placeholder">${escapeHtml(placeholder)}</span>`;

  const populateTemplates = () => {
    const filtered = window.RTI_TEMPLATES.filter((t) => t.type === state.type);
    els.templateSelect.innerHTML = "";
    filtered.forEach((tpl) => {
      const opt = document.createElement("option");
      opt.value = tpl.id;
      opt.textContent = tpl.label;
      els.templateSelect.appendChild(opt);
    });
    if (filtered.some((t) => t.id === state.templateId)) {
      els.templateSelect.value = state.templateId;
    } else if (filtered.length > 0) {
      els.templateSelect.value = filtered[0].id;
    }
  };

  const applyTemplate = (tplId) => {
    const tpl = window.RTI_TEMPLATES.find((t) => t.id === tplId);
    if (!tpl) return;
    state.templateId = tpl.id;
    state.subjectLine = tpl.subject || "";
    state.contextNote = tpl.context || "";
    state.departmentName = tpl.department || "";
    state.pioDesignation = tpl.designation || "";
    state.questions = Array.isArray(tpl.questions) ? [...tpl.questions] : [""];
    if (tpl.appealGround) state.appealGround = tpl.appealGround;
    if (tpl.urgencyReason) state.urgencyReason = tpl.urgencyReason;
    syncInputsFromState();
    renderAll();
    persist();
    showToast(`Loaded template: ${tpl.label}`);
  };

  const syncInputsFromState = () => {
    els.segBtns.forEach((btn) => {
      const active = btn.dataset.type === state.type;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    populateTemplates();

    els.jurisdiction.value = state.jurisdiction;
    els.applicationDate.value = state.applicationDate;
    els.applicantName.value = state.applicantName;
    els.applicantPhone.value = state.applicantPhone;
    els.applicantAddress.value = state.applicantAddress;
    els.applicantEmail.value = state.applicantEmail;
    els.citizenshipNote.value = state.citizenshipNote;
    els.pioDesignation.value = state.pioDesignation;
    els.departmentName.value = state.departmentName;
    els.pioAddress.value = state.pioAddress;
    els.origRtiDate.value = state.origRtiDate;
    els.origDispatchNo.value = state.origDispatchNo;
    els.origPioName.value = state.origPioName;
    els.replyDate.value = state.replyDate;
    els.appealGround.value = state.appealGround;
    els.urgencyReason.value = state.urgencyReason;
    els.subjectLine.value = state.subjectLine;
    els.contextNote.value = state.contextNote;
    els.includeInspection.checked = state.includeInspection;
    els.isBpl.checked = state.isBpl;
    els.feeAmount.value = state.feeAmount;
    els.feeMode.value = state.feeMode;
    els.feeInstrumentNo.value = state.feeInstrumentNo;
    els.feePayableTo.value = state.feePayableTo;
    els.bplCardNo.value = state.bplCardNo;
    els.deliveryMode.value = state.deliveryMode;
    els.enclosures.value = state.enclosures;
    els.calcStartDate.value = state.calcStartDate || todayISO();

    const isAppeal = state.type === "first-appeal";
    const isUrgent = state.type === "life-liberty";

    els.appealFields.classList.toggle("hidden", !isAppeal);
    els.lifeLibertyFields.classList.toggle("hidden", !isUrgent);
    els.recipientHeading.textContent = isAppeal
      ? "3. First Appellate Authority (FAA)"
      : "3. Public Information Officer (PIO)";
    els.feeCard.querySelector("h2").textContent = isAppeal
      ? "5. Appeal Notes & Enclosures"
      : "5. Application Fee & Mode";

    els.feeDetails.classList.toggle("hidden", state.isBpl || isAppeal);
    els.bplDetails.classList.toggle("hidden", !state.isBpl || isAppeal);
  };

  const renderQuestions = () => {
    els.questionsList.innerHTML = "";
    state.questions.forEach((q, idx) => {
      const item = document.createElement("div");
      item.className = "question-item";

      const head = document.createElement("div");
      head.className = "question-head";

      const label = document.createElement("span");
      label.className = "question-num";
      label.textContent =
        state.type === "first-appeal" ? `Prayer / Relief ${idx + 1}` : `Information Item ${idx + 1}`;

      const ctrls = document.createElement("div");
      ctrls.className = "question-controls";

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "icon-btn";
      upBtn.title = "Move up";
      upBtn.textContent = "↑";
      upBtn.disabled = idx === 0;
      upBtn.addEventListener("click", () => {
        [state.questions[idx - 1], state.questions[idx]] = [
          state.questions[idx],
          state.questions[idx - 1]
        ];
        renderAll();
        persist();
      });

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.className = "icon-btn";
      downBtn.title = "Move down";
      downBtn.textContent = "↓";
      downBtn.disabled = idx === state.questions.length - 1;
      downBtn.addEventListener("click", () => {
        [state.questions[idx + 1], state.questions[idx]] = [
          state.questions[idx],
          state.questions[idx + 1]
        ];
        renderAll();
        persist();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "icon-btn del";
      delBtn.title = "Delete item";
      delBtn.textContent = "×";
      delBtn.disabled = state.questions.length <= 1;
      delBtn.addEventListener("click", () => {
        state.questions.splice(idx, 1);
        renderAll();
        persist();
      });

      ctrls.append(upBtn, downBtn, delBtn);
      head.append(label, ctrls);

      const ta = document.createElement("textarea");
      ta.rows = 2;
      ta.value = q;
      ta.placeholder =
        state.type === "first-appeal"
          ? "State the relief/direction sought from the First Appellate Authority..."
          : "Ask for a specific record, copy, report, register, or file noting...";
      ta.addEventListener("input", (e) => {
        state.questions[idx] = e.target.value;
        updateWordCountAndLinter();
        renderPreview();
        persist();
      });

      item.append(head, ta);
      els.questionsList.appendChild(item);
    });
  };

  const getBodyWordsCount = () => {
    const parts = [
      state.subjectLine,
      state.contextNote,
      state.urgencyReason,
      ...state.questions
    ]
      .filter(Boolean)
      .join(" ")
      .trim();
    if (!parts) return 0;
    return parts.split(/\s+/).filter(Boolean).length;
  };

  const updateWordCountAndLinter = () => {
    const count = getBodyWordsCount();
    els.wordCounter.textContent = `${count} / 500 words`;
    els.wordCounter.classList.toggle("over", state.jurisdiction === "central" && count > 500);

    const tips = [];
    const combinedQuestions = state.questions.join(" ");

    if (state.type !== "first-appeal") {
      if (/\b(why|explain|justify|clarify|opinion|reason for not)\b/i.test(combinedQuestions)) {
        tips.push({
          cls: "warn",
          text: "Tip (Sec. 2(f)): Questions asking 'why', 'explain', or 'justify' are often rejected as seeking opinions. Rephrase to ask for certified copies of existing records, file notings, or reasons recorded on file."
        });
      }

      if (/\b(personal|aadhaar|salary|pan card|phone number|private|bank account)\b/i.test(combinedQuestions)) {
        tips.push({
          cls: "info",
          text: "Check (Sec. 8(1)(j)): Requests involving third-party personal information may be denied unless you show larger public interest or that the info relates to your own record."
        });
      }
    }

    if (/\[[^\]]+\]/.test([state.subjectLine, state.contextNote, ...state.questions].join(" "))) {
      tips.push({
        cls: "warn",
        text: "Placeholders detected (text inside [square brackets]). Replace all bracketed placeholders before printing or sending."
      });
    }

    if (state.jurisdiction === "central" && count > 500) {
      tips.push({
        cls: "warn",
        text: "Central RTI Rules, 2012 (Rule 3) advise keeping applications within 500 words (excluding addresses and annexures). Applications cannot be rejected solely for exceeding 500 words, but trimming helps."
      });
    }

    if (tips.length === 0 && count > 0) {
      tips.push({
        cls: "ok",
        text: "Draft looks clean: specific, well-structured, and free of common drafting pitfalls."
      });
    }

    els.linterBox.innerHTML = tips
      .map((t) => `<div class="lint-item ${t.cls}">${escapeHtml(t.text)}</div>`)
      .join("");
  };

  const getEffectiveQuestions = () => {
    const qs = state.questions.map((q) => q.trim()).filter(Boolean);
    if (state.includeInspection && state.type !== "first-appeal") {
      qs.push(
        "Permit me to inspect the relevant original records/files/work under Section 2(j)(i) of the RTI Act, 2005 on a mutually convenient date and time, and allow me to take notes, extracts, or certified copies thereof."
      );
    }
    return qs;
  };

  const getEnclosuresList = () => {
    const list = [];
    if (state.type === "first-appeal") {
      list.push("Self-attested copy of original RTI Application");
      list.push("Proof of submission (Speed Post receipt / Online acknowledgement)");
      if (state.replyDate) {
        list.push(`Copy of PIO reply dated ${formatDateIndian(state.replyDate)}`);
      }
    } else if (state.isBpl) {
      list.push(
        `Self-attested copy of valid BPL Card / Certificate${
          state.bplCardNo.trim() ? ` (No. ${state.bplCardNo.trim()})` : ""
        }`
      );
    } else if (state.feeMode !== "Online Portal") {
      const feePart = state.feeInstrumentNo.trim()
        ? ` — No. ${state.feeInstrumentNo.trim()}`
        : "";
      list.push(
        `${state.feeMode} of Rs. ${state.feeAmount || 10}/- towards prescribed RTI application fee${feePart}`
      );
    }

    if (state.enclosures.trim()) {
      state.enclosures
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((item) => list.push(item));
    }
    return list;
  };

  const getFeeParagraphText = () => {
    if (state.type === "first-appeal") return "";
    if (state.isBpl) {
      const bplNo = state.bplCardNo.trim()
        ? ` (Certificate/Card No.: ${state.bplCardNo.trim()})`
        : "";
      return `Fee Exemption (BPL): I belong to the Below Poverty Line (BPL) category${bplNo}. Under the proviso to Section 7(5) of the RTI Act, 2005, no application fee is payable. A self-attested copy of my valid BPL certificate is enclosed herewith.`;
    }
    if (state.feeMode === "Online Portal") {
      return `Application Fee: The prescribed application fee of Rs. ${state.feeAmount || 10}/- is being paid online through the RTI Portal (rtionline.gov.in).`;
    }
    const inst = state.feeInstrumentNo.trim()
      ? ` bearing No. ${state.feeInstrumentNo.trim()}`
      : "";
    const payable = state.feePayableTo.trim()
      ? ` payable to "${state.feePayableTo.trim()}"`
      : "";
    return `Application Fee: The prescribed RTI application fee of Rs. ${state.feeAmount || 10}/- is enclosed via ${state.feeMode}${inst}${payable}.`;
  };

  const renderPreview = () => {
    const isAppeal = state.type === "first-appeal";
    const isUrgent = state.type === "life-liberty";
    const titleText = isAppeal
      ? "First Appeal Under Section 19(1) of the Right to Information Act, 2005"
      : isUrgent
      ? "Urgent RTI Application (Life or Liberty) — Proviso to Section 7(1), RTI Act, 2005"
      : "Application Under Section 6(1) of the Right to Information Act, 2005";

    const questions = getEffectiveQuestions();
    const enclosures = getEnclosuresList();
    const feeText = getFeeParagraphText();

    const contactLines = [];
    if (state.applicantPhone.trim()) contactLines.push(`Mobile: ${escapeHtml(state.applicantPhone.trim())}`);
    if (state.applicantEmail.trim()) contactLines.push(`Email: ${escapeHtml(state.applicantEmail.trim())}`);

    let bodyIntro = "";
    if (isAppeal) {
      bodyIntro = `
        <p class="block">
          I had filed an application under Section 6(1) of the Right to Information Act, 2005 before
          <strong>${valOrPlaceholder(state.origPioName, "[Original PIO Designation / Office]")}</strong>
          on <strong>${formatDateIndian(state.origRtiDate)}</strong>${
            state.origDispatchNo.trim()
              ? ` (Ref / Speed Post No.: ${escapeHtml(state.origDispatchNo.trim())})`
              : ""
          }.
        </p>
        <p class="block">
          <strong>Ground for Appeal:</strong> ${escapeHtml(APPEAL_GROUND_TEXT[state.appealGround] || APPEAL_GROUND_TEXT["no-reply"])}
        </p>
        ${
          state.contextNote.trim()
            ? `<p class="block pre-line">${escapeHtml(state.contextNote.trim())}</p>`
            : ""
        }
        <p class="block"><strong>Relief / Prayer Sought:</strong></p>
      `;
    } else {
      bodyIntro = `
        ${
          isUrgent
            ? `<p class="block"><strong>Urgency (48-Hour Proviso to Section 7(1)):</strong> ${valOrPlaceholder(
                state.urgencyReason,
                "[State why this concerns life or personal liberty requiring reply within 48 hours.]"
              )}</p>`
            : ""
        }
        <p class="block">
          ${state.citizenshipNote === "yes" ? "I am a citizen of India and request the following information under the Right to Information Act, 2005" : "I request the following information under the Right to Information Act, 2005"}${
            state.contextNote.trim() ? `:` : `:`
          }
        </p>
        ${
          state.contextNote.trim()
            ? `<p class="block pre-line"><em>Context / Reference:</em> ${escapeHtml(state.contextNote.trim())}</p>`
            : ""
        }
      `;
    }

    const listHtml =
      questions.length > 0
        ? `<ol class="info-list">${questions.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}</ol>`
        : `<p class="placeholder">[Add at least one information request item on the left.]</p>`;

    const closingHtml = isAppeal
      ? `
        <p class="block">
          I hereby state that the facts stated above are true to the best of my knowledge and belief. I request an opportunity of being heard (in person or via video conferencing) before a final order is passed, if required.
        </p>
      `
      : `
        <p class="block">
          <strong>Preferred Form of Information:</strong> ${escapeHtml(state.deliveryMode)}.
        </p>
        <p class="block">${escapeHtml(feeText)}</p>
        <p class="block">
          If the requested information (in whole or in part) is held by another public authority, kindly transfer the application under <strong>Section 6(3)</strong> of the RTI Act, 2005 within 5 days of receipt and inform me in writing.
        </p>
        <p class="block">
          Please provide the name and designation of the First Appellate Authority (FAA) along with your reply as mandated under Section 7(8)(iii).${
            isUrgent
              ? " As this request concerns life or liberty, kindly furnish the information within <strong>48 hours</strong> under the proviso to Section 7(1)."
              : " Kindly furnish the information within <strong>30 days</strong> under Section 7(1)."
          }
        </p>
      `;

    const enclosuresHtml =
      enclosures.length > 0
        ? `
          <div class="enclosures-block">
            <strong>Enclosures:</strong>
            <ol style="margin:6px 0 0;padding-left:20px;">
              ${enclosures.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}
            </ol>
          </div>
        `
        : "";

    els.letterPreview.innerHTML = `
      <h2 class="letter-title">${escapeHtml(titleText)}</h2>

      <div class="meta-right">
        <strong>Date:</strong> ${escapeHtml(formatDateIndian(state.applicationDate))}
      </div>

      <div class="block">
        <span class="block-label">To,</span>
        <div class="pre-line">${valOrPlaceholder(state.pioDesignation, "[PIO / FAA Designation]")}</div>
        <div class="pre-line">${valOrPlaceholder(state.departmentName, "[Department / Public Authority Name]")}</div>
        <div class="pre-line">${valOrPlaceholder(state.pioAddress, "[Office Postal Address with PIN Code]")}</div>
      </div>

      <div class="subject-line">
        Subject: ${valOrPlaceholder(state.subjectLine, "Request for information under the Right to Information Act, 2005")}
      </div>

      <p class="block">Sir / Madam,</p>

      ${bodyIntro}
      ${listHtml}
      ${closingHtml}

      <div class="signature-block">
        <div>
          <span class="block-label">Applicant / Appellant Details:</span>
          <div>${valOrPlaceholder(state.applicantName, "[Applicant Full Name]")}</div>
          <div class="pre-line">${valOrPlaceholder(state.applicantAddress, "[Postal Address with PIN Code]")}</div>
          ${contactLines.length ? `<div>${contactLines.join("<br />")}</div>` : ""}
        </div>
        <div class="sig-right">
          <div>Yours faithfully,</div>
          <div class="sig-space"></div>
          <div><strong>(${valOrPlaceholder(state.applicantName, "Signature & Name")})</strong></div>
          <div style="font-size:12px;color:#555;">Signature of Applicant${isAppeal ? " / Appellant" : ""}</div>
        </div>
      </div>

      ${enclosuresHtml}
    `;
  };

  const buildPlainText = (asMarkdown = false) => {
    const isAppeal = state.type === "first-appeal";
    const isUrgent = state.type === "life-liberty";
    const heading = isAppeal
      ? "FIRST APPEAL UNDER SECTION 19(1) OF THE RIGHT TO INFORMATION ACT, 2005"
      : isUrgent
      ? "URGENT RTI APPLICATION (LIFE OR LIBERTY) — PROVISO TO SECTION 7(1), RTI ACT, 2005"
      : "APPLICATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005";

    const lines = [];
    lines.push(asMarkdown ? `# ${heading}` : heading);
    lines.push("");
    lines.push(`Date: ${formatDateIndian(state.applicationDate)}`);
    lines.push("");
    lines.push("To,");
    lines.push(state.pioDesignation || "[PIO / FAA Designation]");
    lines.push(state.departmentName || "[Department / Public Authority Name]");
    lines.push(state.pioAddress || "[Office Postal Address with PIN Code]");
    lines.push("");
    lines.push(
      `${asMarkdown ? "**Subject:** " : "Subject: "}${
        state.subjectLine || "Request for information under the RTI Act, 2005"
      }`
    );
    lines.push("");
    lines.push("Sir / Madam,");
    lines.push("");

    if (isAppeal) {
      lines.push(
        `I had filed an application under Section 6(1) of the Right to Information Act, 2005 before ${
          state.origPioName || "[Original PIO Designation / Office]"
        } on ${formatDateIndian(state.origRtiDate)}${
          state.origDispatchNo.trim() ? ` (Ref / Speed Post No.: ${state.origDispatchNo.trim()})` : ""
        }.`
      );
      lines.push("");
      lines.push(
        `Ground for Appeal: ${APPEAL_GROUND_TEXT[state.appealGround] || APPEAL_GROUND_TEXT["no-reply"]}`
      );
      if (state.contextNote.trim()) {
        lines.push("");
        lines.push(state.contextNote.trim());
      }
      lines.push("");
      lines.push("Relief / Prayer Sought:");
    } else {
      if (isUrgent) {
        lines.push(
          `Urgency (48-Hour Proviso to Section 7(1)): ${
            state.urgencyReason || "[State why this concerns life or personal liberty.]"
          }`
        );
        lines.push("");
      }
      lines.push(
        `${
          state.citizenshipNote === "yes" ? "I am a citizen of India and " : "I "
        }request the following information under the Right to Information Act, 2005:`
      );
      if (state.contextNote.trim()) {
        lines.push("");
        lines.push(`Context / Reference: ${state.contextNote.trim()}`);
      }
    }

    lines.push("");
    getEffectiveQuestions().forEach((q, idx) => {
      lines.push(`${idx + 1}. ${q}`);
    });
    lines.push("");

    if (isAppeal) {
      lines.push(
        "I hereby state that the facts stated above are true to the best of my knowledge and belief. I request an opportunity of being heard before a final order is passed, if required."
      );
    } else {
      lines.push(`Preferred Form of Information: ${state.deliveryMode}.`);
      lines.push("");
      lines.push(getFeeParagraphText());
      lines.push("");
      lines.push(
        "If the requested information (in whole or in part) is held by another public authority, kindly transfer the application under Section 6(3) of the RTI Act, 2005 within 5 days of receipt and inform me in writing."
      );
      lines.push("");
      lines.push(
        `Please provide the name and designation of the First Appellate Authority (FAA) along with your reply as mandated under Section 7(8)(iii). Kindly furnish the information within ${
          isUrgent ? "48 hours (proviso to Section 7(1))" : "30 days (Section 7(1))"
        }.`
      );
    }

    lines.push("");
    lines.push("Yours faithfully,");
    lines.push("");
    lines.push(state.applicantName || "[Applicant Full Name]");
    lines.push(state.applicantAddress || "[Postal Address with PIN Code]");
    if (state.applicantPhone.trim()) lines.push(`Mobile: ${state.applicantPhone.trim()}`);
    if (state.applicantEmail.trim()) lines.push(`Email: ${state.applicantEmail.trim()}`);

    const enc = getEnclosuresList();
    if (enc.length) {
      lines.push("");
      lines.push("Enclosures:");
      enc.forEach((e, i) => lines.push(`${i + 1}. ${e}`));
    }

    return lines.join("\n");
  };

  const renderTimeline = () => {
    const start = state.calcStartDate || todayISO();
    const items = [
      { label: "Life & Liberty (Sec. 7(1) proviso)", value: formatDateIndian(addDaysISO(start, 2)) },
      { label: "Transfer Deadline (Sec. 6(3) · 5 days)", value: formatDateIndian(addDaysISO(start, 5)) },
      { label: "Normal Reply Deadline (Sec. 7(1) · 30 days)", value: formatDateIndian(addDaysISO(start, 30)) },
      { label: "Third-Party Info (Sec. 11 · 40 days)", value: formatDateIndian(addDaysISO(start, 40)) },
      { label: "First Appeal Window Ends (Sec. 19(1) · +30d)", value: formatDateIndian(addDaysISO(start, 60)) },
      { label: "Second Appeal Reference (+90d from FAA order)", value: "Within 90 days of FAA order" }
    ];
    els.timelineResults.innerHTML = items
      .map(
        (it) =>
          `<div class="tl-box"><span class="tl-label">${escapeHtml(it.label)}</span><span class="tl-date">${escapeHtml(it.value)}</span></div>`
      )
      .join("");
  };

  const renderAll = () => {
    renderQuestions();
    updateWordCountAndLinter();
    renderPreview();
    renderTimeline();
  };

  const downloadFile = (content, filename, mime) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const bindField = (el, key, afterChange) => {
    const eventName = el.type === "checkbox" || el.tagName === "SELECT" || el.type === "date" ? "change" : "input";
    el.addEventListener(eventName, () => {
      state[key] = el.type === "checkbox" ? el.checked : el.value;
      if (afterChange) afterChange();
      updateWordCountAndLinter();
      renderPreview();
      persist();
    });
  };

  const wireEvents = () => {
    els.segBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextType = btn.dataset.type;
        if (nextType === state.type) return;
        state.type = nextType;
        const firstTpl = window.RTI_TEMPLATES.find((t) => t.type === nextType);
        syncInputsFromState();
        if (firstTpl) {
          applyTemplate(firstTpl.id);
        } else {
          renderAll();
          persist();
        }
      });
    });

    els.templateSelect.addEventListener("change", (e) => applyTemplate(e.target.value));

    bindField(els.jurisdiction, "jurisdiction");
    bindField(els.applicationDate, "applicationDate");
    bindField(els.applicantName, "applicantName");
    bindField(els.applicantPhone, "applicantPhone");
    bindField(els.applicantAddress, "applicantAddress");
    bindField(els.applicantEmail, "applicantEmail");
    bindField(els.citizenshipNote, "citizenshipNote");
    bindField(els.pioDesignation, "pioDesignation");
    bindField(els.departmentName, "departmentName");
    bindField(els.pioAddress, "pioAddress");
    bindField(els.origRtiDate, "origRtiDate");
    bindField(els.origDispatchNo, "origDispatchNo");
    bindField(els.origPioName, "origPioName");
    bindField(els.replyDate, "replyDate");
    bindField(els.appealGround, "appealGround");
    bindField(els.urgencyReason, "urgencyReason");
    bindField(els.subjectLine, "subjectLine");
    bindField(els.contextNote, "contextNote");
    bindField(els.includeInspection, "includeInspection");
    bindField(els.isBpl, "isBpl", () => {
      els.feeDetails.classList.toggle("hidden", state.isBpl || state.type === "first-appeal");
      els.bplDetails.classList.toggle("hidden", !state.isBpl || state.type === "first-appeal");
    });
    bindField(els.feeAmount, "feeAmount");
    bindField(els.feeMode, "feeMode");
    bindField(els.feeInstrumentNo, "feeInstrumentNo");
    bindField(els.feePayableTo, "feePayableTo");
    bindField(els.bplCardNo, "bplCardNo");
    bindField(els.deliveryMode, "deliveryMode");
    bindField(els.enclosures, "enclosures");
    bindField(els.calcStartDate, "calcStartDate", renderTimeline);

    els.btnAddQuestion.addEventListener("click", () => {
      state.questions.push("");
      renderAll();
      persist();
      const textareas = els.questionsList.querySelectorAll("textarea");
      if (textareas.length) textareas[textareas.length - 1].focus();
    });

    els.btnToggleGuide.addEventListener("click", () => {
      els.guideCard.classList.toggle("hidden");
      if (!els.guideCard.classList.contains("hidden")) {
        els.guideCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    els.btnCloseGuide.addEventListener("click", () => {
      els.guideCard.classList.add("hidden");
    });

    els.btnCopyText.addEventListener("click", async () => {
      const txt = buildPlainText(false);
      try {
        await navigator.clipboard.writeText(txt);
        showToast("Copied plain-text draft to clipboard!");
      } catch {
        const ta = document.createElement("textarea");
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("Copied plain-text draft to clipboard!");
      }
    });

    els.btnDownloadTxt.addEventListener("click", () => {
      const slug = state.type === "first-appeal" ? "rti-first-appeal" : "rti-application";
      downloadFile(buildPlainText(false), `${slug}-${state.applicationDate || todayISO()}.txt`, "text/plain;charset=utf-8");
      showToast("Downloaded .txt draft");
    });

    els.btnDownloadMd.addEventListener("click", () => {
      const slug = state.type === "first-appeal" ? "rti-first-appeal" : "rti-application";
      downloadFile(buildPlainText(true), `${slug}-${state.applicationDate || todayISO()}.md`, "text/markdown;charset=utf-8");
      showToast("Downloaded .md draft");
    });

    const doPrint = () => window.print();
    els.btnPrint.addEventListener("click", doPrint);
    els.btnPrintTop.addEventListener("click", doPrint);

    els.btnReset.addEventListener("click", () => {
      if (!window.confirm("Clear all fields and reset the current draft?")) return;
      state = defaultState();
      localStorage.removeItem(STORAGE_KEY);
      syncInputsFromState();
      renderAll();
      showToast("Draft cleared");
    });
  };

  syncInputsFromState();
  wireEvents();
  renderAll();
})();
