

// رقم الواتساب بصيغة دولية صحيحة بدون + أو مسافات
// مثال لمصر: 2015XXXXXXX  (20 كود الدولة + الرقم بدون 0 في البداية)
const WHATSAPP_NUMBER = "201550771014";

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function buildWhatsAppUrl(message) {
    const base = "https://wa.me/";
    const encodedText = encodeURIComponent(message);
    return `${base}${WHATSAPP_NUMBER}?text=${encodedText}`;
}

function initStaticWhatsAppLinks() {
    const staticLink = document.getElementById("staticWhatsApp");
    const heroLink = document.getElementById("heroWhatsApp");
    const footerLink = document.getElementById("footerWhatsApp");

    const defaultText = "مرحباً، أود الحجز/الاستفسار عن دروس في أكاديمية DIY.";
    const url = buildWhatsAppUrl(defaultText);

    [staticLink, heroLink, footerLink].forEach((el) => {
        if (el) {
            el.href = url;
            el.target = "_blank";
            el.rel = "noopener noreferrer";
        }
    });
}

function handleBookingSubmit(e) {
    e.preventDefault();

    const studentName = document.getElementById("studentName")?.value.trim();
    const parentPhone = document.getElementById("parentPhone")?.value.trim();
    const stage = document.getElementById("stage")?.value;
    const subjects = document.getElementById("subjects")?.value.trim();
    const preferredTime = document.getElementById("preferredTime")?.value.trim();
    const notes = document.getElementById("notes")?.value.trim();

    if (!studentName || !parentPhone || !stage || !subjects) {
        alert("من فضلك أكمل البيانات الأساسية (الاسم، رقم ولي الأمر، المرحلة، المواد).");
        return;
    }

    const lines = [
        "طلب حجز / استفسار من موقع أكاديمية DIY:",
        "-----------------------------------",
        `اسم الطالب: ${studentName}`,
        `رقم ولي الأمر: ${parentPhone}`,
        `المرحلة الدراسية: ${stage}`,
        `المواد المطلوبة: ${subjects}`,
        preferredTime ? `الأوقات المناسبة: ${preferredTime}` : "",
        notes ? `ملاحظات إضافية: ${notes}` : "",
        "-----------------------------------",
        "من فضلك تواصل معي لتأكيد التفاصيل."
    ].filter(Boolean);

    const message = lines.join("\n");
    const url = buildWhatsAppUrl(message);

    window.open(url, "_blank", "noopener,noreferrer");
}

function initNavToggle() {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
        links.classList.toggle("open");
    });

    links.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
            links.classList.remove("open");
        });
    });
}

function initYear() {
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear().toString();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initStaticWhatsAppLinks();
    initNavToggle();
    initYear();
});


