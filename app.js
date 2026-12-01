let curCarMult = 1, curCarName = "Седан / Хэтчбек", curBase = 1500, curPart = "Дверь", curMult = 1, curSizeLabel = "До 3 см (с монету)", curMinutes = 35, curQty = 1;
let estimateItems = [{ title: "Дверь • До 3 см (1 шт.)", price: 1500, mins: 35 }];

function toggleMenu() { document.getElementById("navMenu").classList.toggle("open"); }
function selectBento(card) { document.querySelectorAll(".bento-card").forEach(c => c.classList.remove("featured")); card.classList.add("featured"); }

function pickCarType(btn) {
    document.querySelectorAll(".car-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    curCarMult = Number(btn.getAttribute("data-cmult"));
    curCarName = btn.getAttribute("data-cname");
    document.getElementById("carClassOut").innerText = curCarName;

    const shapes = {
        "Седан / Хэтчбек": { body: "M55,150 L75,110 L165,100 L245,50 L415,50 L495,100 L545,115 L555,150 L520,160 L80,160 Z", hood: "M75,110 L165,100 L175,130 L68,135 Z", fender: "M165,100 L220,100 L220,153 L175,153 L175,130 Z", door: "M225,100 L375,100 L375,153 L225,153 Z", roof: "M245,50 L415,50 L435,93 L225,93 Z", trunk: "M380,100 L495,100 L545,115 L540,150 L380,153 Z", r: 30, y: 160 },
        "Кроссовер": { body: "M55,145 L75,98 L175,90 L240,40 L470,40 L535,95 L550,145 L515,155 L85,155 Z", hood: "M75,98 L175,90 L180,125 L68,130 Z", fender: "M175,90 L225,90 L225,148 L180,148 L180,125 Z", door: "M230,90 L385,90 L385,148 L230,148 Z", roof: "M240,40 L470,40 L485,84 L225,84 Z", trunk: "M390,90 L530,90 L545,145 L390,148 Z", r: 34, y: 158 },
        "Внедорожник / Минивэн": { body: "M55,140 L70,88 L185,82 L225,28 L525,28 L545,88 L550,140 L515,150 L85,150 Z", hood: "M70,88 L185,82 L188,118 L64,122 Z", fender: "M185,82 L230,82 L230,142 L188,142 L188,118 Z", door: "M235,82 L395,82 L395,142 L235,142 Z", roof: "M225,28 L525,28 L532,76 L220,76 Z", trunk: "M400,82 L540,82 L545,140 L400,142 Z", r: 37, y: 155 }
    };
    const s = shapes[curCarName];
    if (s) {
        document.getElementById("carBodyBg").setAttribute("d", s.body);
        document.getElementById("svgHood").setAttribute("d", s.hood);
        document.getElementById("svgFender").setAttribute("d", s.fender);
        document.getElementById("svgDoor").setAttribute("d", s.door);
        document.getElementById("svgRoof").setAttribute("d", s.roof);
        document.getElementById("svgTrunk").setAttribute("d", s.trunk);
        ["wheelF1", "wheelR1"].forEach(id => { document.getElementById(id).setAttribute("r", s.r); document.getElementById(id).setAttribute("cy", s.y); });
        ["wheelF2", "wheelR2"].forEach(id => document.getElementById(id).setAttribute("cy", s.y));
    }
    calcSingle();
}

function pickSvgPart(el) { document.querySelectorAll(".svg-part").forEach(p => p.classList.remove("active-part")); el.classList.add("active-part"); curBase = Number(el.getAttribute("data-price")); curPart = el.getAttribute("data-name"); calcSingle(); }
function pickSize(btn) { document.querySelectorAll(".size-pill").forEach(b => b.classList.remove("active")); btn.classList.add("active"); curMult = Number(btn.getAttribute("data-mult")); curSizeLabel = btn.getAttribute("data-label"); curMinutes = Number(btn.getAttribute("data-time")); calcSingle(); }
function pickQty(btn) { document.querySelectorAll(".qty-pill").forEach(b => b.classList.remove("active")); btn.classList.add("active"); curQty = Number(btn.getAttribute("data-qty")); calcSingle(); }

function getCurrentCalc() {
    let cost = curBase * curMult * curCarMult * (curQty === 2 ? 1.8 : (curQty === 3 ? 2.4 : 1));
    let extra = [];
    if (document.getElementById("ribFlag").checked) { cost *= 1.3; extra.push("ребро"); }
    if (document.getElementById("aluFlag").checked) { cost *= 1.25; extra.push("алюминий"); }
    if (document.getElementById("trimFlag").checked) { cost += 500; extra.push("обшивка"); }
    if (document.getElementById("polishFlag").checked) { cost += 800; extra.push("полировка"); }
    cost = Math.round(cost / 100) * 100;
    let qtyText = curQty === 2 ? "2 шт." : (curQty === 3 ? "3+ шт./град" : "1 шт.");
    return { title: curPart + " • " + curSizeLabel + " • " + qtyText + (extra.length ? " (" + extra.join(", ") + ")" : ""), price: cost, mins: curMinutes * curQty };
}

function calcSingle() {
    const item = getCurrentCalc();
    document.getElementById("previewTitle").innerText = item.title;
    document.getElementById("previewPrice").innerText = item.price.toLocaleString("ru-RU") + " ₽";
    if (estimateItems.length === 1) { estimateItems.splice(0, 1, item); renderEstimate(); }
}

function addToEstimate() { estimateItems.push(getCurrentCalc()); renderEstimate(); }
function removeFromEstimate(idx) { estimateItems.splice(idx, 1); renderEstimate(); }

function renderEstimate() {
    const listBox = document.getElementById("estimateList");
    document.getElementById("itemsBadge").innerText = estimateItems.length + " поз.";
    if (estimateItems.length === 0) { listBox.innerHTML = "<p style='color:#94a3b8; font-size:13px; text-align:center; padding:10px;'>Смета пуста.</p>"; document.getElementById("totalCostOut").innerText = "0 ₽"; document.getElementById("totalTimeOut").innerText = "0 мин"; document.getElementById("comboDiscount").style.display = "none"; return; }
    listBox.innerHTML = estimateItems.map((it, idx) => "<div class='est-item'><span>" + it.title + "</span><div><strong>" + it.price.toLocaleString("ru-RU") + " ₽</strong><button class='est-del' onclick='removeFromEstimate(" + idx + ")'>✕</button></div></div>").join("");
    let sum = estimateItems.reduce((acc, x) => acc + x.price, 0);
    let mins = estimateItems.reduce((acc, x) => acc + x.mins, 0);
    if (estimateItems.length >= 2) { sum = Math.round((sum * 0.85) / 100) * 100; document.getElementById("comboDiscount").style.display = "block"; } else { document.getElementById("comboDiscount").style.display = "none"; }
    document.getElementById("totalTimeOut").innerText = mins >= 60 ? "~" + (mins / 60).toFixed(1) + " ч." : "~" + mins + " мин";
    document.getElementById("totalCostOut").innerText = "от " + sum.toLocaleString("ru-RU") + " ₽";
}

function openEstimateModal() {
    if (estimateItems.length === 0) { alert("Добавьте хотя бы одну вмятину в смету!"); return; }
    const car = document.getElementById("carModelField").value.trim() || "не указана";
    const summary = "Авто: " + car + " (" + curCarName + "). Позиции: " + estimateItems.map(i => i.title).join("; ") + ". Смета: " + document.getElementById("totalCostOut").innerText + ".";
    document.getElementById("modalMsg").innerText = summary + " Нажмите кнопку ниже, чтобы отправить расчёт в Telegram и прикрепить фото.";
    document.getElementById("tgLink").href = "https://t.me" + encodeURIComponent("Здравствуйте! Хочу оценить удаление вмятин (Омская вмятина).\n" + summary);
    document.getElementById("modalBox").style.display = "flex";
}

function closeModalBox() { document.getElementById("modalBox").style.display = "none"; }
function toggleAccordion(btn) { const box = btn.parentElement; box.classList.toggle("open"); btn.querySelector("span").innerText = box.classList.contains("open") ? "−" : "+"; }

calcSingle(); renderEstimate();
