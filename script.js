// ===============================
// تحميل البيانات
// ===============================

function loadProfile() {
    document.getElementById("cover").src = profile.cover;
    document.getElementById("logo").src = profile.logo;
    document.getElementById("name").textContent = profile.name;
    document.getElementById("title").textContent = profile.title;
}

// ===============================
// إنشاء الروابط
// ===============================

function loadLinks() {

    document.getElementById("phone").href =
        "tel:" + profile.phone;

    document.getElementById("whatsapp").href =
        "https://wa.me/" + profile.whatsapp;

    document.getElementById("instagram").href =
        "https://instagram.com/" + profile.instagram;

    document.getElementById("telegram").href =
        "https://t.me/" + profile.telegram;

    document.getElementById("email").href =
        "mailto:" + profile.email;

    document.getElementById("website").href =
        profile.website;
}

// ===============================
// إظهار وإخفاء الأزرار
// ===============================

function toggleButton(id, show) {

    if (!show) {
        document.getElementById(id).style.display = "none";
    }

}

function toggleButtons() {

    toggleButton("phone", profile.showPhone);
    toggleButton("whatsapp", profile.showWhatsapp);
    toggleButton("instagram", profile.showInstagram);
    toggleButton("telegram", profile.showTelegram);
    toggleButton("email", profile.showEmail);
    toggleButton("website", profile.showWebsite);
    toggleButton("saveContact", profile.showSaveContact);
    toggleButton("share", profile.showShare);

}

// ===============================
// مشاركة البطاقة
// ===============================

function shareCard() {

    const shareButton = document.getElementById("share");

    shareButton.addEventListener("click", async () => {

        if (navigator.share) {

            await navigator.share({
                title: profile.name,
                text: profile.title,
                url: window.location.href
            });

        } else {

            await navigator.clipboard.writeText(window.location.href);

            alert("تم نسخ رابط البطاقة.");

        }

    });

}

// ===============================
// تشغيل المشروع
// ===============================

loadProfile();
loadLinks();
toggleButtons();
shareCard();

// ===============================
// تطبيق ألوان القالب
// ===============================

document.documentElement.style.setProperty(
    "--primary",
    profile.theme.primary
);

document.documentElement.style.setProperty(
    "--secondary",
    profile.theme.secondary
);

document.documentElement.style.setProperty(
    "--background",
    profile.theme.background
);
// ===============================
// إنشاء QR Code
// ===============================

new QRCode(document.getElementById("qrcode"), {
    text: window.location.href,
    width: 150,
    height: 150,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
});