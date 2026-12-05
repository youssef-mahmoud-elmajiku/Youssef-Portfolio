

// إضافة تأثير الأنيميشن عند التحميل
const addAnimationClass = (elements, animationClass) => {
    elements.forEach((ele) => ele.classList.add(animationClass));
};

addAnimationClass(
    document.querySelectorAll(".home .home-content .btn-sci .sci a"),
    "right"
);
addAnimationClass(document.querySelectorAll(".heading"), "top");
addAnimationClass(document.querySelectorAll(".resume-item"), "bottom");
addAnimationClass(document.querySelectorAll(".tab-item"), "bottom");
addAnimationClass(
    document.querySelectorAll(".contact-box .contact-detail"),
    "left"
);

// تبديل كلاس 'active' للعناصر (مثل النوافذ المنبثقة)
const toggleActive = (trigger, target) => {
    trigger.addEventListener("click", () => target.classList.toggle("active"));
};

toggleActive(
    document.querySelector(".header .btn"),
    document.querySelector(".setting-popup")
);
toggleActive(
    document.querySelector(".setting-popup .setting-head .btn"),
    document.querySelector(".setting-popup")
);

// إعداد خيارات الخلفية وتخزينها في localStorage
const setBgColor = (first, second) => {
    document.documentElement.style.setProperty("--bg-color", first);
    document.documentElement.style.setProperty("--secound-bg-color", second);
    localStorage.setItem("first_bg", first);
    localStorage.setItem("second_bg", second);
};

const savedFirstBg = localStorage.getItem("first_bg");
const savedSecondBg = localStorage.getItem("second_bg");
if (savedFirstBg && savedSecondBg) setBgColor(savedFirstBg, savedSecondBg);

document
    .querySelectorAll(".setting-item.bg-color .tap-grid div")
    .forEach((box) => {
        box.addEventListener("click", (e) => {
            handleActive(box.parentElement.children, box);
            setBgColor(e.target.dataset.first, e.target.dataset.secound);
        });
    });

// إعداد اللون الرئيسي وتخزينه
const setMainColor = (color) => {
    document.documentElement.style.setProperty("--main-color", color);
    localStorage.setItem("main_color", color);
};

const savedMainColor = localStorage.getItem("main_color");
if (savedMainColor) setMainColor(savedMainColor);

document
    .querySelectorAll(".setting-item.main-color .tap-grid div")
    .forEach((color) => {
        color.addEventListener("click", (e) => {
            handleActive(color.parentElement.children, color);
            setMainColor(e.target.dataset.color);
        });
    });

// التحكم في القائمة الجانبية
const navbar = document.querySelector("header .navbar");
const menuIcon = document.querySelector("header .nav-toggle");
const header = document.querySelector("header");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");
const resumeButtons = document.querySelectorAll(".resume-btn");
const resumeDetails = document.querySelectorAll(".resume-detail");
const portfolioLists = document.querySelectorAll(".portfolio-list");
const portfolioBoxes = document.querySelectorAll(".portfolio-box");

// التبديل بين فتح وإغلاق القائمة عند النقر على الأيقونة
menuIcon?.addEventListener("click", () => {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("active");
});

// دالة لتنشيط العنصر المحدد وإلغاء تنشيط الآخرين
const handleActive = (elements, activeElement) => {
    elements.forEach((ele) => ele.classList.remove("active"));
    activeElement.classList.add("active");
};

// تحسين الأداء عند التمرير باستخدام debounce
let scrollTimeout;
window.addEventListener("scroll", () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        let top = window.scrollY;

        // تمييز الرابط النشط عند التمرير
        sections.forEach((sec) => {
            let offset = sec.offsetTop - 200;
            let height = sec.offsetHeight;
            let link = document.querySelector(
                `header nav a[href="#${sec.id}"]`
            );
            if (top >= offset && top < offset + height && link) {
                handleActive(navLinks, link);
            }
        });

        // إضافة/إزالة كلاس "sticky" للهيدر
        header.classList.toggle("sticky", top > 100);

        // إغلاق القائمة عند التمرير للأسفل
        if (navbar.classList.contains("active")) {
            menuIcon.classList.remove("fa-x");
            navbar.classList.remove("active");
        }
    }, 100);
});

// التعامل مع تبويبات السيرة الذاتية
resumeButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
        handleActive(resumeButtons, btn);
        handleActive(resumeDetails, resumeDetails[idx]);
    });
});

// التعامل مع تبويبات المشاريع
portfolioLists.forEach((list, idx) => {
    list.addEventListener("click", () => {
        handleActive(portfolioLists, list);
        handleActive(portfolioBoxes, portfolioBoxes[idx]);
    });
});

// تطبيق تأثيرات التمرير باستخدام IntersectionObserver
const animateOnScroll = (elements, activeClass) => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) =>
                entry.target.classList.toggle(activeClass, entry.isIntersecting)
            );
        },
        // { rootMargin: "500px 0px 200px 0px" }
        { rootMargin: "20px 0px 20px 0px" }
    );
    elements.forEach((ele) => observer.observe(ele));
};

animateOnScroll(document.querySelectorAll(".left"), "left-active");
animateOnScroll(document.querySelectorAll(".right"), "right-active");
animateOnScroll(document.querySelectorAll(".top"), "top-active");
animateOnScroll(document.querySelectorAll(".bottom"), "bottom-active");

/* ========================== التحقق من الفورم ==================== */
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const inputs = form.querySelectorAll("input, textarea");
    const PUBLIC_KEY = "yeaUsavjTiJKYNFgA";

    emailjs.init(PUBLIC_KEY);

    // عرض الخطأ عن طريق تغيير لون الحقل فقط
    function showError(input) {
        input.classList.add("error");
        setTimeout(() => input.classList.remove("error"), 3000);
    }

    function validateInput(input) {
        if (input.value.trim() === "") {
            showError(input);
            return false;
        }

        if (
            input.id === "email" &&
            !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
                input.value
            )
        ) {
            showError(input);
            return false;
        }

        if (input.id === "phone" && !/^\d{10,15}$/.test(input.value)) {
            showError(input);
            return false;
        }

        return true;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValidForm = Array.from(inputs).every(validateInput);

        if (isValidForm) {
            emailjs
                .send("service_ym41574", "template_qd9nf49", {
                    from_name: form.name.value,
                    email_id: form.email.value,
                    phone_number: form.phone.value,
                    subject: form.subject.value,
                    message: form.message.value,
                })
                .then(() => {
                    Swal.fire({
                        title: "✅ Message Sent!",
                        text: "Your message has been sent successfully.",
                        icon: "success",
                        confirmButtonColor: "#4CAF50",
                    });
                    form.reset();
                })
                .catch((error) => {
                    Swal.fire({
                        title: "❌ Error!",
                        text: `Failed to send message: ${error.text}`,
                        icon: "error",
                        confirmButtonColor: "#d33",
                    });
                });
        }
    });
});

  // منع الكليك يمين
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  // منع اختصارات أدوات المطور والحفظ
  document.addEventListener("keydown", function (e) {
    // F12
    if (e.keyCode == 123) {
      e.preventDefault();
    }

    // Ctrl+Shift+I أو Ctrl+Shift+J أو Ctrl+U أو Ctrl+S
    if (
      (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J")) ||
      (e.ctrlKey && (e.key === "U" || e.key === "S"))
    ) {
      e.preventDefault();
      alert("هذا الإجراء غير مسموح به على هذا الموقع.");
    }
  });

