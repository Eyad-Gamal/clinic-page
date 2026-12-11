// غيّر الرقم ده برقم واتساب العيادة (بالصيغة الدولية من غير + ولا أصفار)
var PHONE = "201500043512";
var CLINIC = "عيادة د. نهى عبد الحميد";

function waUrl(text) {
  return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
}

function buildMessage(v) {
  var m = "السلام عليكم، عايز أحجز ميعاد في " + CLINIC + ".\n" +
    "الاسم: " + v.name + "\n" +
    "الموبايل: " + v.phone + "\n" +
    "الخدمة: " + v.service + "\n" +
    "اليوم المناسب: " + v.day + " (" + v.time + ")";
  if (v.note) m += "\nملاحظة: " + v.note;
  return m;
}

var form = document.getElementById("book");
var err = document.getElementById("err");
var serviceSelect = document.getElementById("f-service");

function val() {
  return {
    name: document.getElementById("f-name").value.trim(),
    phone: document.getElementById("f-phone").value.trim(),
    service: serviceSelect.value,
    day: document.getElementById("f-day").value,
    time: document.getElementById("f-time").value,
    note: document.getElementById("f-note").value.trim()
  };
}

function show(t) {
  err.textContent = t;
  err.hidden = !t;
  return false;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var v = val();
  var digits = v.phone.replace(/[\s\-+]/g, "");
  if (!v.name) return show("اكتب اسمك الأول.");
  if (!/^(\+?20|0)?1[0125]\d{8}$/.test(digits)) {
    return show("رقم الموبايل مش مظبوط. اكتبه زي 01012345678.");
  }
  show("");
  var url = waUrl(buildMessage(v));
  window.open(url, "_blank", "noopener") || (location.href = url);
});

// Pre-select service when clicking "احجز الخدمة" on any card
document.querySelectorAll("[data-pick-service]").forEach(function (link) {
  link.addEventListener("click", function () {
    if (serviceSelect) {
      serviceSelect.value = link.dataset.pickService;
    }
  });
});

// Quick WhatsApp contact link in hours card
var quickWa = document.getElementById("quickWa");
if (quickWa) {
  quickWa.href = waUrl("السلام عليكم، عندي استفسار بخصوص المواعيد في " + CLINIC + ".");
  quickWa.target = "_blank";
  quickWa.rel = "noopener";
}

// Lightbox for clinic interior photos
var lightbox = document.getElementById("lightbox");
var lbImg = document.getElementById("lbImg");
var lbCap = document.getElementById("lbCap");
function openLightbox(src, alt, caption) {
  lbImg.src = src;
  lbImg.alt = alt;
  lbCap.textContent = caption;
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}
function closeLightbox() {
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".space-card").forEach(function (card) {
  card.addEventListener("click", function () {
    var img = card.querySelector("img");
    var title = card.querySelector("figcaption b");
    var desc = card.querySelector("figcaption span");
    var cap = (title ? title.textContent : "") + (desc ? " — " + desc.textContent : "");
    openLightbox(img.src, img.alt, cap);
  });
});
document.querySelectorAll("#lightbox [data-close]").forEach(function (el) {
  el.addEventListener("click", closeLightbox);
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeLightbox();
});

// Subtle 3D tilt on clinic photos
if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  document.querySelectorAll("[data-tilt]").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(800px) rotateY(" + (x * 5).toFixed(2) + "deg) rotateX(" + (-y * 5).toFixed(2) + "deg) translateY(-3px)";
    });
    el.addEventListener("pointerleave", function () {
      el.style.transform = "";
    });
  });
}
