(function () {
    "use strict";

    const STORAGE_KEY = "awobalance_workspace_v1";
    const root = (document.getElementById("awobalance-root") || document.getElementById("awobalance-root"));
    if (!root) return;

    const DEFAULT_RECORDS = [
        {
            code: "MUT-2026-4890",
            period: "31 Ekim 2026 İtibarıyla (2026/10)",
            targetCompany: "Anadolu Endüstriyel Makine San. ve Tic. A.Ş.",
            targetTax: "Marmara Kurumlar V.D. · 1040882910",
            currency: "TRY",
            direction: "BORÇ (DEBIT)",
            amount: 184500.00,
            invoiceCount: "6 Adet Fatura · 153.750,00 ₺",
            status: "approved"
        },
        {
            code: "MUT-2026-4891",
            period: "31 Ekim 2026 İtibarıyla (2026/10)",
            targetCompany: "Kuzey Yıldızı Lojistik ve Dış Ticaret Ltd. Şti.",
            targetTax: "Kozyatağı V.D. · 5920441820",
            currency: "EUR",
            direction: "ALACAK (CREDIT)",
            amount: 14200.00,
            invoiceCount: "3 Adet Fatura · 14.200,00 €",
            status: "pending"
        }
    ];

    let state = {
        isPro: true,
        records: DEFAULT_RECORDS.slice()
    };

    function esc(s) {
        return String(s || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function fmtMoney(val, cur) {
        const n = Number(val || 0);
        const sym = cur === "EUR" ? "€" : cur === "USD" ? "$" : cur === "GBP" ? "£" : "₺";
        return n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + sym;
    }

    function setStatus(msg) {
        const el = document.getElementById("amt-status");
        if (el) el.textContent = msg;
    }

    function getFields() {
        return {
            docType: document.getElementById("amt-doc-type")?.value || "cari",
            code: document.getElementById("amt-code")?.value || "MUT-2026-4890",
            period: document.getElementById("amt-period")?.value || "",
            currency: document.getElementById("amt-currency")?.value || "TRY",
            direction: document.getElementById("amt-direction")?.value || "BORÇ (DEBIT)",
            amount: parseFloat(document.getElementById("amt-amount")?.value || "0") || 0,
            invoiceCount: document.getElementById("amt-invoice-count")?.value || "",
            targetCompany: document.getElementById("amt-target-company")?.value || "",
            targetTax: document.getElementById("amt-target-tax")?.value || "",
            targetContact: document.getElementById("amt-target-contact")?.value || "",
            status: document.getElementById("amt-status-select")?.value || "pending",
            note: document.getElementById("amt-note")?.value || "",
            company: document.getElementById("amt-company")?.value || "",
            tax: document.getElementById("amt-tax")?.value || "",
            iban: document.getElementById("amt-iban")?.value || "",
            senderPerson: document.getElementById("amt-sender-person")?.value || ""
        };
    }

    function renderA4Sheet() {
        const f = getFields();
        const container = document.getElementById("amt-sheet-preview");
        if (!container) return;

        const docTitle =
            f.docType === "babs"
                ? "RESMİ BA / BS FATURA VE TUTAR MUTABAKAT MEKTUBU"
                : f.docType === "combined"
                ? "CARİ HESAP BAKİYESİ VE BA / BS BİRLEŞİK MUTABAKAT MEKTUBU"
                : "CARİ HESAP BAKİYE MUTABAKAT MEKTUBU";

        const statusBadge =
            f.status === "approved"
                ? '<span style="background:#dcfce7;color:#166534;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;">✅ MUTABIKIZ (ONAYLANDI)</span>'
                : f.status === "disputed"
                ? '<span style="background:#fee2e2;color:#991b1b;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;">⚠️ MUTABIK DEĞİLİZ (FARK VAR)</span>'
                : '<span style="background:#fef3c7;color:#92400e;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;">⏳ ONAY BEKLİYOR</span>';

        container.innerHTML = `
            <div style="border:2px solid #0f172a;padding:24px;border-radius:8px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0f172a;padding-bottom:14px;margin-bottom:18px;">
                    <div>
                        <div style="font-size:11px;font-weight:800;color:#2563eb;letter-spacing:0.6px;">TÜRK TİCARET KANUNU (TTK m.94) UYUMLU RESMİ MUTABAKAT BELGESİ</div>
                        <h2 style="margin:4px 0;font-size:20px;font-weight:900;color:#0f172a;">${esc(f.company)}</h2>
                        <div style="font-size:12px;color:#475569;">Vergi Dairesi / VKN: ${esc(f.tax)}</div>
                        <div style="font-size:12px;color:#475569;">Resmi Banka / IBAN: <strong>${esc(f.iban)}</strong></div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size:12px;font-weight:800;background:#0f172a;color:#fff;padding:5px 12px;border-radius:6px;display:inline-block;margin-bottom:6px;">
                            KOD: ${esc(f.code)}
                        </div>
                        <div>${statusBadge}</div>
                        <div style="font-size:11px;color:#64748b;margin-top:4px;">Dönem: ${esc(f.period)}</div>
                    </div>
                </div>

                <div style="text-align:center;margin:14px 0 18px;padding:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;">
                    <strong style="font-size:15px;letter-spacing:0.4px;color:#0f172a;">${docTitle}</strong>
                </div>

                <div style="margin-bottom:16px;font-size:13px;line-height:1.6;">
                    <strong>Sayın ${esc(f.targetCompany)},</strong><br>
                    <span style="color:#475569;font-size:12px;">(${esc(f.targetTax)} · İlgili: ${esc(f.targetContact)})</span><br><br>
                    Şirketimiz nezdindeki cari hesabınızın <strong>${esc(f.period)}</strong> tarihi itibarıyla bakiyesi ve dönem içi BA/BS fatura hareket özeti aşağıda bilgilerinize sunulmuştur:
                </div>

                <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:13px;">
                    <thead>
                        <tr style="background:#0f172a;color:#fff;">
                            <th style="padding:10px;text-align:left;border:1px solid #0f172a;">Mutabakat Dönemi</th>
                            <th style="padding:10px;text-align:left;border:1px solid #0f172a;">BA / BS Fatura Özeti</th>
                            <th style="padding:10px;text-align:center;border:1px solid #0f172a;">Bakiye Yönü</th>
                            <th style="padding:10px;text-align:right;border:1px solid #0f172a;">Net Mutabakat Bakiyesi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="background:#f8fafc;font-weight:800;">
                            <td style="padding:12px 10px;border:1px solid #cbd5e1;">${esc(f.period)}</td>
                            <td style="padding:12px 10px;border:1px solid #cbd5e1;">${esc(f.invoiceCount)}</td>
                            <td style="padding:12px 10px;border:1px solid #cbd5e1;text-align:center;color:#1d4ed8;">${esc(f.direction)}</td>
                            <td style="padding:12px 10px;border:1px solid #cbd5e1;text-align:right;font-size:16px;color:#0f172a;">${fmtMoney(f.amount, f.currency)}</td>
                        </tr>
                    </tbody>
                </table>

                <div style="font-size:12.5px;color:#334155;background:#fffbeb;border:1px solid #fde68a;padding:12px;border-radius:6px;margin-bottom:20px;line-height:1.55;">
                    <strong>Yasal Bildirim &amp; Mutabakat Notu:</strong><br>
                    ${esc(f.note)}
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:16px;">
                    <div style="border:1px dashed #94a3b8;border-radius:8px;padding:14px;min-height:120px;">
                        <div style="font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;">GÖNDEREN FİRMA KAŞE &amp; İMZA</div>
                        <div style="font-size:13px;font-weight:800;margin-top:4px;">${esc(f.company)}</div>
                        <div style="font-size:11.5px;color:#64748b;margin-top:2px;">${esc(f.senderPerson)}</div>
                        <div style="margin-top:24px;font-size:11px;color:#059669;font-weight:700;">[Dijital Kaşe &amp; Mali Müşavir Onayı]</div>
                    </div>
                    <div style="border:1px dashed #94a3b8;border-radius:8px;padding:14px;min-height:120px;">
                        <div style="font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;">MUHATAP FİRMA ONAYI (KAŞE &amp; İMZA)</div>
                        <div style="font-size:13px;font-weight:800;margin-top:4px;">${esc(f.targetCompany)}</div>
                        <div style="font-size:12px;margin-top:10px;">
                            ☐ Yukarıdaki bakiyede <strong>MUTABIKIZ</strong>.<br>
                            ☐ Yukarıdaki bakiyede <strong>MUTABIK DEĞİLİZ</strong> (Ekstre ektedir).
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function renderEmailView() {
        const f = getFields();
        const box = document.getElementById("amt-email-preview");
        if (!box) return;
        box.innerHTML = `
            <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;background:#ffffff;">
                <tr>
                    <td style="background:#0f172a;color:#ffffff;padding:18px 24px;">
                        <div style="font-size:11px;color:#eab308;font-weight:bold;">CARİ HESAP &amp; BA/BS MUTABAKAT BİLDİRİMİ · ${esc(f.code)}</div>
                        <h3 style="margin:6px 0 0;font-size:18px;">${esc(f.company)}</h3>
                    </td>
                </tr>
                <tr>
                    <td style="padding:22px 24px;color:#1e293b;font-size:14px;line-height:1.6;">
                        <p>Sayın <strong>${esc(f.targetCompany)}</strong> Mali İşler Bölümü,</p>
                        <p>Şirketimiz kayıtlarında <strong>${esc(f.period)}</strong> itibarıyla cari hesap bakiyeniz aşağıda yer almaktadır:</p>
                        <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:14px;margin:14px 0;">
                            <div><strong>Mutabakat Kodu:</strong> ${esc(f.code)}</div>
                            <div><strong>Bakiye Tutarı:</strong> <span style="font-size:17px;font-weight:bold;color:#1d4ed8;">${fmtMoney(f.amount, f.currency)} (${esc(f.direction)})</span></div>
                            <div><strong>BA/BS Fatura Adedi:</strong> ${esc(f.invoiceCount)}</div>
                        </div>
                        <p style="font-size:12.5px;color:#475569;">${esc(f.note)}</p>
                        <p style="margin-top:16px;">Saygılarımızla,<br><strong>${esc(f.senderPerson)}</strong></p>
                    </td>
                </tr>
            </table>
        `;
    }

    function renderPortalTable() {
        const wrap = document.getElementById("amt-records-table");
        if (!wrap) return;
        const rows = state.records
            .map(function (r) {
                const badge =
                    r.status === "approved"
                        ? '<span style="color:#4ade80;font-weight:800;">✅ Mutabıkız</span>'
                        : r.status === "disputed"
                        ? '<span style="color:#f87171;font-weight:800;">⚠️ Fark Var</span>'
                        : '<span style="color:#fbbf24;font-weight:800;">⏳ Bekliyor</span>';
                return `<tr>
                    <td style="padding:8px;border-bottom:1px solid var(--amt-border);"><code>${esc(r.code)}</code></td>
                    <td style="padding:8px;border-bottom:1px solid var(--amt-border);">${esc(r.targetCompany)}</td>
                    <td style="padding:8px;border-bottom:1px solid var(--amt-border);">${esc(r.period)}</td>
                    <td style="padding:8px;border-bottom:1px solid var(--amt-border);font-weight:800;">${fmtMoney(r.amount, r.currency)} (${esc(r.direction)})</td>
                    <td style="padding:8px;border-bottom:1px solid var(--amt-border);">${badge}</td>
                </tr>`;
            })
            .join("");
        wrap.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:12.5px;">
            <thead><tr style="text-align:left;color:var(--amt-muted);">
                <th style="padding:8px;">Kod</th><th style="padding:8px;">Muhatap Firma</th><th style="padding:8px;">Dönem</th><th style="padding:8px;">Bakiye</th><th style="padding:8px;">Durum</th>
            </tr></thead>
            <tbody>${rows}</tbody>
        </table>`;
    }

    function renderAll() {
        renderA4Sheet();
        renderEmailView();
        renderPortalTable();
    }

    // Default note
    const noteEl = document.getElementById("amt-note");
    if (noteEl && !noteEl.value) {
        noteEl.value =
            "6102 sayılı Türk Ticaret Kanunu'nun 94. maddesi gereğince, işbu mutabakat mektubunun tarafınıza ulaşmasından itibaren 1 ay içerisinde yazılı itirazda bulunulmadığı takdirde cari hesap bakiyesinin kabul edilmiş sayılacağını bilgilerinize sunarız.";
    }

    root.querySelectorAll("input, select, textarea").forEach(function (el) {
        el.addEventListener("input", renderAll);
        el.addEventListener("change", renderAll);
    });

    root.querySelectorAll(".amt-tabs button").forEach(function (btn) {
        btn.addEventListener("click", function () {
            root.querySelectorAll(".amt-tabs button").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const tab = btn.getAttribute("data-tab");
            document.getElementById("amt-view-pdf")?.classList.toggle("hidden", tab !== "pdf");
            document.getElementById("amt-view-email")?.classList.toggle("hidden", tab !== "email");
            document.getElementById("amt-view-portal")?.classList.toggle("hidden", tab !== "portal");
        });
    });

    document.getElementById("amt-gen-code")?.addEventListener("click", function () {
        const rnd = Math.floor(1000 + Math.random() * 9000);
        document.getElementById("amt-code").value = "MUT-2026-" + rnd;
        renderAll();
    });

    document.getElementById("amt-print-btn")?.addEventListener("click", function () {
        window.print();
    });

    document.getElementById("amt-copy-email-btn")?.addEventListener("click", function () {
        const html = document.getElementById("amt-email-preview")?.innerHTML || "";
        navigator.clipboard.writeText(html);
        setStatus("✅ 600px HTML Mutabakat E-Postası panoya kopyalandı!");
    });

    document.getElementById("amt-add-record-btn")?.addEventListener("click", function () {
        const f = getFields();
        const existingIdx = state.records.findIndex((r) => r.code === f.code);
        const rec = {
            code: f.code,
            period: f.period,
            targetCompany: f.targetCompany,
            targetTax: f.targetTax,
            currency: f.currency,
            direction: f.direction,
            amount: f.amount,
            invoiceCount: f.invoiceCount,
            status: f.status
        };
        if (existingIdx >= 0) state.records[existingIdx] = rec;
        else state.records.unshift(rec);
        renderAll();
        setStatus("✅ Mutabakat kaydı (" + f.code + ") canlı sorgulama listesine eklendi.");
    });

    document.getElementById("amt-lookup-btn")?.addEventListener("click", function () {
        const q = (document.getElementById("amt-lookup-input")?.value || "").trim().toUpperCase();
        const out = document.getElementById("amt-lookup-result");
        if (!out) return;
        const found = state.records.find((r) => r.code.toUpperCase() === q);
        if (!found) {
            out.innerHTML = `<div style="padding:12px;border-radius:8px;background:rgba(239,68,68,0.15);color:#fca5a5;">⚠️ '${esc(q)}' kodlu mutabakat kaydı bulunamadı.</div>`;
            return;
        }
        out.innerHTML = `
            <div style="padding:14px;border-radius:10px;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.4);">
                <div style="font-weight:800;color:#4ade80;margin-bottom:6px;">✅ MUTABAKAT KAYDI BULUNDU (${esc(found.code)})</div>
                <div><strong>Firma:</strong> ${esc(found.targetCompany)}</div>
                <div><strong>Dönem:</strong> ${esc(found.period)}</div>
                <div><strong>Bakiye:</strong> ${fmtMoney(found.amount, found.currency)} (${esc(found.direction)}) · ${esc(found.invoiceCount)}</div>
                <div style="margin-top:10px;display:flex;gap:8px;">
                    <button type="button" class="amt-btn primary" data-confirm-code="${esc(found.code)}" data-confirm-val="approved">✅ Bakiyede Mutabıkız (Onayla)</button>
                    <button type="button" class="amt-btn secondary" data-confirm-code="${esc(found.code)}" data-confirm-val="disputed">⚠️ Fark Var / İtiraz Bildir</button>
                </div>
            </div>
        `;
        out.querySelectorAll("[data-confirm-code]").forEach(function (b) {
            b.addEventListener("click", function () {
                found.status = b.getAttribute("data-confirm-val");
                renderAll();
                setStatus("✅ Mutabakat durumu güncellendi: " + found.code);
            });
        });
    });

    document.getElementById("amt-sync-awosign")?.addEventListener("click", function () {
        try {
            const raw = localStorage.getItem("awobalance_brand_bridge_v1");
            if (raw) {
                const d = JSON.parse(raw);
                const b = d.brand || d;
                if (b.company) document.getElementById("amt-company").value = b.company;
                if (b.taxOffice || b.taxNo) document.getElementById("amt-tax").value = (b.taxOffice || "") + " · " + (b.taxNo || b.taxNumber || "");
                if (b.ibanTry) document.getElementById("amt-iban").value = b.ibanTry;
                renderAll();
                setStatus("✅ AwoSign kurumsal kimlik ve IBAN bilgileri çekildi!");
            }
        } catch (e) {}
    });

    document.getElementById("amt-theme")?.addEventListener("change", function (e) {
        root.setAttribute("data-theme", e.target.value);
    });

    document.getElementById("amt-save-wp")?.addEventListener("click", function () {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ fields: getFields(), records: state.records }));
        } catch (e) {}
        setStatus("💾 Mutabakat çalışma alanı kaydedildi!");
    });

    renderAll();
})();

