document.addEventListener("DOMContentLoaded", function () {
  console.log("Website Loaded Successfully.");
  initializeWebsite();
});

/* ==========================================================
   WEBSITE CONTROL CENTER
========================================================== */
function initializeWebsite() {
  initializeLoader();
  initializeNavbar();
  initializeActiveNavigation();
  initializeTechnologyCards();
  initializeContactForm();
  animateCounters();
  revealCustomOnScroll();
  initializeDarkMode();
  initializeProjectSearch();
}

/* ==========================================================
   DARK MODE
========================================================== */
function initializeDarkMode() {
  const buttons = document.querySelectorAll(".theme-toggle");
  if (buttons.length === 0) return;

  function syncIcons(isDark) {
    buttons.forEach(function (btn) {
      const icon = btn.querySelector("i");
      if (!icon) return;
      if (isDark) {
        icon.classList.replace("bi-brightness-high-fill", "bi-moon-stars-fill");
      } else {
        icon.classList.replace("bi-moon-stars-fill", "bi-brightness-high-fill");
      }
    });
  }

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    syncIcons(true);
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      syncIcons(isDark);
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  });
}

/* ==========================================================
   PROJECT SEARCH
========================================================== */
function initializeProjectSearch() {
  const search = document.getElementById("projectSearch");
  if (!search) return;

  const cards = document.querySelectorAll(".project-card-custom");
  const noProjects = document.getElementById("noProjects");

  search.addEventListener("input", function () {
    const value = this.value.toLowerCase();
    let found = false;

    cards.forEach((card) => {
      const text = card.innerText.toLowerCase();
      if (text.includes(value)) {
        card.style.display = "block";
        found = true;
      } else {
        card.style.display = "none";
      }
    });

    if (noProjects) noProjects.style.display = found ? "none" : "block";
  });
}

/* ==========================================================
   PAGE LOADER
========================================================== */
function initializeLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;

  window.addEventListener("load", function () {
    setTimeout(function () {
      loader.style.opacity = "0";
      loader.style.visibility = "hidden";
      loader.style.transition = "0.6s";
    }, 700);
  });
}

/* ==========================================================
   STICKY NAVBAR
========================================================== */
function initializeNavbar() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 60) {
      navbar.classList.add("shadow");
      navbar.style.padding = "10px 0";
    } else {
      navbar.classList.remove("shadow");
      navbar.style.padding = "15px 0";
    }
  });
}

/* ==========================================================
   ACTIVE NAVIGATION LINK
========================================================== */
function initializeActiveNavigation() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (href === "#" + currentSection) {
        link.classList.add("active");
      }
    });
  });
}

/* ==========================================================
   COUNTERS
========================================================== */
function animateCounters() {
  const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(function (counter) {
    observer.observe(counter);
  });
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  let current = 0;
  const increment = Math.max(target / 120, 1);

  const update = () => {
    current += increment;
    if (current < target) {
      counter.innerText = Math.floor(current);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };
  update();
}

/* ==========================================================
   TECHNOLOGY CARDS ANIMATION
========================================================== */
function initializeTechnologyCards() {
  const cards = document.querySelectorAll(".technology-card");
  if (!cards.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach(function (card) {
    observer.observe(card);
  });
}

/* ==========================================================
   SCROLL REVEAL - Custom Sections
========================================================== */
const customRevealEls = document.querySelectorAll(
  ".project-card-custom, .skill-card-custom, .testimonial-card-custom"
);

customRevealEls.forEach((el) => el.classList.add("fade-up-custom"));

function revealCustomOnScroll() {
  customRevealEls.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active-custom");
    }
  });
}

window.addEventListener("scroll", revealCustomOnScroll);
revealCustomOnScroll();

/* ==========================================================
   FORM ALERT
========================================================== */
function showFormAlert(message, type = "success") {
  const alertBox = document.getElementById("formAlert");
  if (!alertBox) return;

  alertBox.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;

  alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ==========================================================
   CONTACT FORM — FINAL 3-STEP FLOW
   Step 1: Immediate "Opening email client..." alert (12s)
   Step 2: Mail client opens in new tab
   Step 3: After 12s -> Thank You message + 20s grace
========================================================== */
function initializeContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const submitBtn = document.getElementById("submitBtn");
  const messageBox = document.getElementById("message");
  const charCount = document.getElementById("charCount");

  const fields = [
    { id: "name", label: "Full Name" },
    { id: "email", label: "Email Address" },
    { id: "phone", label: "Phone Number" },
    { id: "service", label: "Service" },
    { id: "subject", label: "Project Subject" },
    { id: "message", label: "Project Details" },
  ];

  if (messageBox && charCount) {
    messageBox.addEventListener("input", function () {
      charCount.textContent = `${this.value.length} / 500`;
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("formAlert").innerHTML = "";

    let missingFields = [];

    fields.forEach(function (field) {
      const input = document.getElementById(field.id);
      input.classList.remove("valid-field", "invalid-field");

      if (input.value.trim() === "") {
        missingFields.push(field.label);
        input.classList.add("invalid-field");
      } else {
        input.classList.add("valid-field");
      }
    });

    const email = document.getElementById("email");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() !== "" && !emailPattern.test(email.value)) {
      email.classList.remove("valid-field");
      email.classList.add("invalid-field");
      missingFields.push("Valid Email Address");
    }

    const phone = document.getElementById("phone");
    const phonePattern = /^[0-9+\-\s()]{7,20}$/;
    if (phone.value.trim() !== "" && !phonePattern.test(phone.value)) {
      phone.classList.remove("valid-field");
      phone.classList.add("invalid-field");
      missingFields.push("Valid Phone Number");
    }

    if (missingFields.length > 0) {
      showFormAlert(
        "Please complete the following:<br><br>• " +
          [...new Set(missingFields)].join("<br>• "),
        "danger"
      );
      return;
    }

    const nameVal = document.getElementById("name").value.trim();
    const emailVal = document.getElementById("email").value.trim();
    const phoneVal = document.getElementById("phone").value.trim();
    const serviceVal = document.getElementById("service").value.trim();
    const subjectVal = document.getElementById("subject").value.trim();
    const messageVal = document.getElementById("message").value.trim();

    const emailSubject = `New Consultation Request — ${serviceVal} | ${subjectVal}`;

    const body = `Project Request

Full Name: ${nameVal}
Email: ${emailVal}
Phone: ${phoneVal}
Service: ${serviceVal}
Subject: ${subjectVal}

Message:
${messageVal}

Submitted: ${new Date().toLocaleString()}
`;

    const mailtoLink =
      "mailto:nurabsystems@gmail.com?subject=" +
      encodeURIComponent(emailSubject) +
      "&body=" +
      encodeURIComponent(body);

    /* STEP 1 — Immediate alert: Opening email client */
    showFormAlert(
      "<strong>Opening your email client…</strong><br><br>" +
        "A new tab is opening with your project request pre-filled.<br>" +
        "Please do not close this page — a Thank You message will appear in a moment.",
      "info"
    );

    /* STEP 2 — Mail client opens in NEW tab */
    const mailWindow = window.open(mailtoLink, "_blank");
    if (!mailWindow) {
      const a = document.createElement("a");
      a.href = mailtoLink;
      a.target = "_blank";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    /* Loading state on button */
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span class="spinner-border spinner-border-sm me-2"></span>Preparing...';

    /* STEP 3 — After 12s replace with Thank You alert, 20s grace */
    setTimeout(function () {
      showFormAlert(
        "<strong>Thank You!</strong><br><br>" +
          "Your email client has been opened in a new tab with your project request pre-filled.<br>" +
          "Please review and send the email at your own pace.<br><br>" +
          "You will be redirected to the <strong>Thank You page</strong> in 20 seconds, " +
          "or you can choose now:<br><br>" +
          '<a href="thankyou.html" class="btn btn-sm btn-primary me-2">' +
          '<i class="bi bi-check-circle-fill me-1"></i>View Thank You Page</a>' +
          '<a href="index.html" class="btn btn-sm btn-outline-secondary">' +
          '<i class="bi bi-house-door-fill me-1"></i>Return Home</a>',
        "success"
      );

      form.reset();
      fields.forEach(function (field) {
        const input = document.getElementById(field.id);
        input.classList.remove("valid-field", "invalid-field");
      });
      if (charCount) charCount.textContent = "0 / 500";

      submitBtn.disabled = false;
      submitBtn.innerHTML =
        '<i class="bi bi-send-fill me-2"></i>Send Project Request';

      /* 20-second grace before auto-redirect to Thank You page */
      const redirectTimer = setTimeout(function () {
        window.location.href = "thankyou.html";
      }, 20000);

      /* Cancel the redirect if user clicks Return Home */
      const homeBtn = document.querySelector("#formAlert a[href='index.html']");
      if (homeBtn) {
        homeBtn.addEventListener("click", function () {
          clearTimeout(redirectTimer);
        });
      }
    }, 12000);
  });
}