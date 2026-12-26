/* =========================================================
   FIKRI ARIF FADILLAH
   Portfolio Interactions & Internationalization
   Languages: Indonesian (ID) / English (EN)
   ========================================================= */

"use strict";


/* =========================================================
   01. TRANSLATIONS
   ========================================================= */

const translations = {

  /* =======================================================
     INDONESIAN
     ======================================================= */

  id: {

    /* Accessibility */
    "accessibility.skip":
      "Lewati ke konten utama",

    /* Navigation */
    "nav.aria_label":
      "Navigasi utama",

    "nav.home_label":
      "Fikri Arif Fadillah - Beranda",

    "nav.projects":
      "Proyek",

    "nav.experience":
      "Pengalaman",

    "nav.stack":
      "Keahlian",

    "nav.contact":
      "Kontak",

    "nav.status":
      "Terbuka untuk Kerja",

    "nav.language_label":
      "Ganti bahasa ke Inggris",

    "nav.menu_open":
      "Buka menu navigasi",

    "nav.menu_close":
      "Tutup menu navigasi",

    "nav.mobile_label":
      "Navigasi seluler",


    /* Hero */
    "hero.role":
      "Web Developer & Spesialis Alur Data AI",

    "hero.title":
      "Membangun aplikasi web yang andal, basis data relasional, dan asisten AI praktis.",

    "hero.desc":
      "Lulusan S1 Teknik Informatika dengan fokus pada pengembangan web (PHP, MySQL, JavaScript) serta pengalaman validasi data AI skala internasional. Mengubah kebutuhan nyata menjadi sistem yang terstruktur dan siap digunakan.",

    "hero.cta_primary":
      "Lihat Proyek Pilihan",

    "hero.cta_secondary":
      "Coba @SahabatSiklusID_bot",

    "hero.footer":
      "Berbasis di Jakarta, Indonesia",


    /* Quick Facts */
    "facts.heading":
      "Ringkasan Profil",

    "facts.location_label":
      "Lokasi",

    "facts.location":
      "Jakarta, Indonesia",

    "facts.degree_label":
      "Pendidikan",

    "facts.degree":
      "S1 Teknik Informatika",

    "facts.focus_label":
      "Fokus",

    "facts.focus":
      "Web Development, Database & Applied AI",

    "facts.deployment_label":
      "Deployment",

    "facts.deployment":
      "Linux / Termux, Operasional 24/7",

    "facts.footer":
      "TERBUKA UNTUK PELUANG BARU",


    /* Projects */
    "projects.heading":
      "Proyek Pilihan",

    "projects.desc":
      "Proyek yang berangkat dari kebutuhan nyata, dengan perhatian pada struktur sistem, kegunaan, dan keandalan.",

    "projects.count_label":
      "2 proyek",

    "projects.highlights":
      "CATATAN IMPLEMENTASI",

    "projects.tech_label":
      "Teknologi yang digunakan",


    /* Project 01 */
    "p1.tag":
      "Bot Telegram • Applied AI",

    "p1.title":
      "Sahabat Siklus — Asisten Kesehatan & Siklus Menstruasi Berbasis AI",

    "p1.desc":
      "Chatbot Telegram (@SahabatSiklusID_bot) yang mencatat tanggal haid dari bahasa percakapan alami, memantau gejala harian, dan memberikan edukasi kesehatan kontekstual.",

    "p1.b1":
      "Integrasi Google Gemini API (gemini-3.5-flash-lite) dengan penyimpanan persisten SQLite.",

    "p1.b2":
      "Sistem triase tanda bahaya medis berlapis (regex pola bahasa sehari-hari + pagar pengaman LLM) untuk rujukan cepat ke dokter Sp.OG / IGD.",

    "p1.b3":
      "Pembatasan kuota pesan harian per pengguna serta perintah hapus data permanen (/hapusdata) demi kepatuhan privasi.",

    "p1.link":
      "Buka di Telegram ↗",


    /* Project 02 */
    "p2.tag":
      "Aplikasi Web • Skripsi",

    "p2.title":
      "Sistem Pakar Deteksi Dini Risiko Stunting pada Balita",

    "p2.desc":
      "Aplikasi pendukung keputusan klinis berbasis web untuk Posyandu RW 005 Papanggo guna memetakan risiko stunting menggunakan metode Certainty Factor.",

    "p2.b1":
      "Perancangan skema relasional MySQL dan kontrol akses 4 peran pengguna (Admin, Kader Posyandu, Ahli Gizi, dan Ibu Balita).",

    "p2.b2":
      "Otomatisasi perhitungan bobot nilai kepastian untuk menghasilkan rekomendasi intervensi dini yang terukur.",

    "p2.context":
      "PROYEK TUGAS AKHIR",


    /* Experience */
    "exp.heading":
      "Pengalaman & Pendidikan",

    "exp.desc":
      "Pengalaman profesional, pendidikan formal, dan pelatihan yang membentuk cara saya bekerja.",

    "exp.work_heading":
      "Pengalaman Kerja",

    "exp.job1_role":
      "AI Data Annotator (Freelance)",

    "exp.job1_meta":
      "Nexter AI — Korea Selatan • Apr 2024 – Mei 2025",

    "exp.job1_b1":
      "Menyiapkan dataset teks dan gambar berlabel dengan presisi tinggi untuk kebutuhan pelatihan model AI.",

    "exp.job1_b2":
      "Berkolaborasi dengan developer terkait spesifikasi data serta menjaga kualitas anotasi melalui pedoman QA yang ketat.",


    /* Education */
    "exp.edu_heading":
      "Pendidikan",

    "exp.edu_degree":
      "S1 Teknik Informatika (Bachelor of Computer Science)",

    "exp.edu_meta":
      "Universitas Indraprasta PGRI • 2019 – 2026 • IPK: 3.06 / 4.00",


    /* Certifications */
    "exp.cert_heading":
      "Sertifikasi & Pelatihan",

    "exp.cert1":
      "Intermediate Assistant Web Developer — Digital Talent Academy, Tingkat Nasional (Apr 2026)",

    "exp.cert2":
      "Fundamental of Assistant Web Developer — Digital Talent Academy, Tingkat Nasional (Mar 2026)",

    "exp.cert3":
      "Workshop Java NetBeans with MySQL (Apr 2021)",


    /* Technical Stack */
    "stack.heading":
      "Keahlian Teknis",

    "stack.desc":
      "Teknologi dan perangkat yang saya gunakan untuk membangun, mengelola, dan memelihara sistem.",

    "stack.cat1":
      "Web & Backend",

    "stack.cat1_desc":
      "Pengembangan antarmuka dan logika aplikasi web.",

    "stack.cat2":
      "Database & AI",

    "stack.cat2_desc":
      "Pengelolaan data terstruktur dan integrasi layanan kecerdasan buatan.",

    "stack.cat3":
      "Alur Kerja & Server",

    "stack.cat3_desc":
      "Version control, lingkungan pengembangan, dan deployment aplikasi.",


    /* Contact */
    "contact.heading":
      "Mari Terhubung",

    "contact.desc":
      "Tersedia untuk posisi IT Support, Staff IT, Quality Assurance, maupun Junior Web Developer.",

    "contact.supporting":
      "Punya peluang kerja atau proyek yang relevan? Silakan hubungi saya melalui salah satu kanal berikut.",

    "contact.copy_email":
      "Salin Email",

    "contact.email_copied":
      "Email berhasil disalin!",

    "contact.email_error":
      "Gagal menyalin email. Silakan salin alamat email secara manual.",

    "contact.whatsapp_label":
      "Hubungi melalui WhatsApp",

    "contact.telegram_label":
      "Buka bot Telegram Sahabat Siklus",


    /* Footer */
    "footer.copy":
      "© 2026 Fikri Arif Fadillah. Dibangun dengan kode bersih.",

    "footer.signature":
      "DIRANCANG & DIKEMBANGKAN DENGAN SENGAJA.",

    "footer.top":
      "KEMBALI KE ATAS",

    "footer.back_to_top":
      "Kembali ke atas",

    "footer.social_label":
      "Tautan sosial"

  },


  /* =======================================================
     ENGLISH
     ======================================================= */

  en: {

    /* Accessibility */
    "accessibility.skip":
      "Skip to main content",

    /* Navigation */
    "nav.aria_label":
      "Main navigation",

    "nav.home_label":
      "Fikri Arif Fadillah - Home",

    "nav.projects":
      "Projects",

    "nav.experience":
      "Experience",

    "nav.stack":
      "Stack",

    "nav.contact":
      "Contact",

    "nav.status":
      "Open to Work",

    "nav.language_label":
      "Switch language to Indonesian",

    "nav.menu_open":
      "Open navigation menu",

    "nav.menu_close":
      "Close navigation menu",

    "nav.mobile_label":
      "Mobile navigation",


    /* Hero */
    "hero.role":
      "Web Developer & AI Data Specialist",

    "hero.title":
      "Building reliable web applications, relational databases, and practical AI assistants.",

    "hero.desc":
      "Computer Science graduate focused on web development with PHP, MySQL, and JavaScript. Experienced in international AI data annotation and validation. I turn real requirements into structured, usable systems.",

    "hero.cta_primary":
      "Explore Selected Work",

    "hero.cta_secondary":
      "Try @SahabatSiklusID_bot",

    "hero.footer":
      "Based in Jakarta, Indonesia",


    /* Quick Facts */
    "facts.heading":
      "At a Glance",

    "facts.location_label":
      "Location",

    "facts.location":
      "Jakarta, Indonesia",

    "facts.degree_label":
      "Education",

    "facts.degree":
      "Bachelor's in Computer Science",

    "facts.focus_label":
      "Focus",

    "facts.focus":
      "Web Development, Databases & Applied AI",

    "facts.deployment_label":
      "Deployment",

    "facts.deployment":
      "Linux / Termux, 24/7 Operation",

    "facts.footer":
      "OPEN TO NEW OPPORTUNITIES",


    /* Projects */
    "projects.heading":
      "Selected Projects",

    "projects.desc":
      "Work shaped by real requirements, with an emphasis on system structure, usability, and reliability.",

    "projects.count_label":
      "2 projects",

    "projects.highlights":
      "ENGINEERING NOTES",

    "projects.tech_label":
      "Technologies used",


    /* Project 01 */
    "p1.tag":
      "Telegram Bot • Applied AI",

    "p1.title":
      "Sahabat Siklus — AI-Powered Menstrual Health Assistant",

    "p1.desc":
      "A Telegram chatbot (@SahabatSiklusID_bot) that records menstrual dates from natural-language messages, tracks daily symptoms, and provides contextual health education.",

    "p1.b1":
      "Integrated the Google Gemini API (gemini-3.5-flash-lite) with persistent SQLite storage.",

    "p1.b2":
      "Implemented layered medical red-flag triage using conversational regex patterns and LLM safeguards to guide users toward timely OB-GYN or emergency care.",

    "p1.b3":
      "Added per-user daily message limits and a permanent data deletion command (/hapusdata) to support user privacy.",

    "p1.link":
      "Open in Telegram ↗",


    /* Project 02 */
    "p2.tag":
      "Web Application • Thesis",

    "p2.title":
      "Expert System for Early Stunting Risk Detection in Toddlers",

    "p2.desc":
      "A web-based clinical decision support application for Posyandu RW 005 Papanggo, designed to assess stunting risk using the Certainty Factor method.",

    "p2.b1":
      "Designed a relational MySQL schema and role-based access control for four user groups: administrators, community health workers, nutritionists, and parents.",

    "p2.b2":
      "Automated certainty-weight calculations to generate measurable early-intervention recommendations.",

    "p2.context":
      "UNDERGRADUATE THESIS",


    /* Experience */
    "exp.heading":
      "Experience & Education",

    "exp.desc":
      "Professional experience, formal education, and training that inform how I approach technical work.",

    "exp.work_heading":
      "Work Experience",

    "exp.job1_role":
      "AI Data Annotator (Freelance)",

    "exp.job1_meta":
      "Nexter AI — South Korea • Apr 2024 – May 2025",

    "exp.job1_b1":
      "Prepared high-precision labeled text and image datasets for AI model training.",

    "exp.job1_b2":
      "Worked with developers on data specifications and maintained annotation quality under strict QA guidelines.",


    /* Education */
    "exp.edu_heading":
      "Education",

    "exp.edu_degree":
      "Bachelor's Degree in Computer Science",

    "exp.edu_meta":
      "Universitas Indraprasta PGRI • 2019 – 2026 • GPA: 3.06 / 4.00",


    /* Certifications */
    "exp.cert_heading":
      "Certifications & Training",

    "exp.cert1":
      "Intermediate Assistant Web Developer — Digital Talent Academy, National Level (Apr 2026)",

    "exp.cert2":
      "Fundamental of Assistant Web Developer — Digital Talent Academy, National Level (Mar 2026)",

    "exp.cert3":
      "Java NetBeans with MySQL Workshop (Apr 2021)",


    /* Technical Stack */
    "stack.heading":
      "Technical Stack",

    "stack.desc":
      "Technologies and tools I use to build, manage, and maintain applications.",

    "stack.cat1":
      "Web & Backend",

    "stack.cat1_desc":
      "Frontend interfaces and server-side application logic.",

    "stack.cat2":
      "Databases & AI",

    "stack.cat2_desc":
      "Structured data management and AI service integration.",

    "stack.cat3":
      "Workflow & Servers",

    "stack.cat3_desc":
      "Version control, development environments, and application deployment.",


    /* Contact */
    "contact.heading":
      "Let's Connect",

    "contact.desc":
      "Available for IT Support, IT Staff, Quality Assurance, and Junior Web Developer roles.",

    "contact.supporting":
      "Have a relevant opportunity or project in mind? Reach out through any of the channels below.",

    "contact.copy_email":
      "Copy Email",

    "contact.email_copied":
      "Email copied to clipboard!",

    "contact.email_error":
      "Couldn't copy the email. Please copy the address manually.",

    "contact.whatsapp_label":
      "Get in touch via WhatsApp",

    "contact.telegram_label":
      "Open the Sahabat Siklus Telegram bot",


    /* Footer */
    "footer.copy":
      "© 2026 Fikri Arif Fadillah. Built with clean code.",

    "footer.signature":
      "INTENTIONALLY DESIGNED & DEVELOPED.",

    "footer.top":
      "BACK TO TOP",

    "footer.back_to_top":
      "Back to top",

    "footer.social_label":
      "Social links"

  }

};


/* =========================================================
   02. APPLICATION CONFIGURATION
   ========================================================= */

const CONFIG = {
  storageKey: "portfolio_lang",
  defaultLanguage: "id",
  supportedLanguages: ["id", "en"],
  email: "fikriarif604@gmail.com",
  feedbackDuration: 3500,
  mobileBreakpoint: 768
};


/* =========================================================
   03. DOM REFERENCES
   ========================================================= */

const DOM = {
  languageToggle: document.getElementById("lang-toggle"),

  mobileMenuToggle: document.getElementById(
    "mobile-menu-toggle"
  ),

  mobileNavigation: document.getElementById(
    "mobile-navigation"
  ),

  copyEmailButton: document.getElementById("copy-email"),

  copyEmailFeedback: document.getElementById(
    "copy-email-feedback"
  ),

  navigationLinks: document.querySelectorAll(
    '.nav-link, .mobile-navigation__link'
  ),

  internalLinks: document.querySelectorAll(
    'a[href^="#"]'
  ),

  sections: document.querySelectorAll(
    "main section[id]"
  )
};


/* =========================================================
   04. LANGUAGE STATE
   ========================================================= */

let currentLanguage = CONFIG.defaultLanguage;

let feedbackTimeout = null;


/**
 * Read the saved language safely.
 * localStorage may be unavailable in restricted browsers.
 */
function getSavedLanguage() {
  try {
    const savedLanguage = localStorage.getItem(
      CONFIG.storageKey
    );

    if (
      CONFIG.supportedLanguages.includes(savedLanguage)
    ) {
      return savedLanguage;
    }
  } catch (error) {
    console.warn(
      "Language preference could not be loaded:",
      error
    );
  }

  return CONFIG.defaultLanguage;
}


/**
 * Save the selected language.
 */
function saveLanguage(language) {
  try {
    localStorage.setItem(
      CONFIG.storageKey,
      language
    );
  } catch (error) {
    console.warn(
      "Language preference could not be saved:",
      error
    );
  }
}


/**
 * Return a translated string.
 */
function translate(key, language = currentLanguage) {
  const dictionary = translations[language];

  if (
    dictionary &&
    Object.prototype.hasOwnProperty.call(dictionary, key)
  ) {
    return dictionary[key];
  }

  const fallback = translations[CONFIG.defaultLanguage];

  if (
    Object.prototype.hasOwnProperty.call(fallback, key)
  ) {
    return fallback[key];
  }

  console.warn(`Missing translation: ${key}`);

  return key;
}


/* =========================================================
   05. APPLY TRANSLATIONS
   ========================================================= */

/**
 * Translate all elements containing data-i18n.
 *
 * textContent is used intentionally to avoid injecting
 * HTML through translation strings.
 */
function translateTextElements() {
  const elements = document.querySelectorAll(
    "[data-i18n]"
  );

  elements.forEach((element) => {
    const key = element.dataset.i18n;

    if (!key) return;

    element.textContent = translate(key);
  });
}


/**
 * Translate accessibility labels.
 *
 * HTML uses data-i18n-aria-label.
 */
function translateAriaLabels() {
  const elements = document.querySelectorAll(
    "[data-i18n-aria-label]"
  );

  elements.forEach((element) => {
    const key = element.getAttribute(
      "data-i18n-aria-label"
    );

    if (!key) return;

    element.setAttribute(
      "aria-label",
      translate(key)
    );
  });
}


/**
 * Update the language toggle visual state.
 */
function updateLanguageToggle() {
  if (!DOM.languageToggle) return;

  const options = DOM.languageToggle.querySelectorAll(
    "[data-lang]"
  );

  options.forEach((option) => {
    const isActive =
      option.dataset.lang === currentLanguage;

    option.classList.toggle(
      "is-active",
      isActive
    );
  });

  DOM.languageToggle.setAttribute(
    "aria-pressed",
    String(currentLanguage === "en")
  );

  DOM.languageToggle.setAttribute(
    "aria-label",
    translate("nav.language_label")
  );

  DOM.languageToggle.setAttribute(
    "title",
    currentLanguage === "id"
      ? "Switch to English"
      : "Ganti ke Bahasa Indonesia"
  );
}


/**
 * Update the browser tab title and description.
 */
function updatePageMetadata() {
  const descriptions = {
    id: "Portofolio Fikri Arif Fadillah, Web Developer dan Spesialis Alur Data AI berbasis di Jakarta, Indonesia. Berfokus pada pengembangan web, basis data relasional, dan integrasi AI.",

    en: "Portfolio of Fikri Arif Fadillah, a Jakarta-based Web Developer and AI Data Specialist focused on web applications, relational databases, and practical AI integration."
  };

  const titles = {
    id: "Fikri Arif Fadillah | Web Developer & Spesialis Data AI",

    en: "Fikri Arif Fadillah | Web Developer & AI Data Specialist"
  };

  document.title = titles[currentLanguage];

  const descriptionElement = document.querySelector(
    'meta[name="description"]'
  );

  if (descriptionElement) {
    descriptionElement.setAttribute(
      "content",
      descriptions[currentLanguage]
    );
  }

  const ogDescription = document.querySelector(
    'meta[property="og:description"]'
  );

  if (ogDescription) {
    ogDescription.setAttribute(
      "content",
      descriptions[currentLanguage]
    );
  }

  const ogTitle = document.querySelector(
    'meta[property="og:title"]'
  );

  if (ogTitle) {
    ogTitle.setAttribute(
      "content",
      titles[currentLanguage]
    );
  }

  const ogLocale = document.querySelector(
    'meta[property="og:locale"]'
  );

  if (ogLocale) {
    ogLocale.setAttribute(
      "content",
      currentLanguage === "id"
        ? "id_ID"
        : "en_US"
    );
  }
}


/**
 * Apply a language without reloading the page.
 */
function setLanguage(language, persist = true) {
  if (
    !CONFIG.supportedLanguages.includes(language)
  ) {
    language = CONFIG.defaultLanguage;
  }

  currentLanguage = language;

  document.documentElement.lang = language;

  translateTextElements();
  translateAriaLabels();
  updateLanguageToggle();
  updatePageMetadata();

  updateMobileMenuLabel();

  if (persist) {
    saveLanguage(language);
  }

  /*
   * Clear any old clipboard feedback when
   * switching languages.
   */
  clearCopyFeedback();
}


/**
 * Switch between Indonesian and English.
 */
function toggleLanguage() {
  const nextLanguage =
    currentLanguage === "id" ? "en" : "id";

  setLanguage(nextLanguage);
}


/**
 * Initialize language controls.
 */
function initializeLanguage() {
  const savedLanguage = getSavedLanguage();

  setLanguage(savedLanguage, false);

  if (DOM.languageToggle) {
    DOM.languageToggle.addEventListener(
      "click",
      toggleLanguage
    );
  }
}


/* =========================================================
   06. MOBILE NAVIGATION
   ========================================================= */

/**
 * Update the mobile menu accessibility label.
 */
function updateMobileMenuLabel() {
  if (!DOM.mobileMenuToggle) return;

  const isExpanded =
    DOM.mobileMenuToggle.getAttribute(
      "aria-expanded"
    ) === "true";

  DOM.mobileMenuToggle.setAttribute(
    "aria-label",
    translate(
      isExpanded
        ? "nav.menu_close"
        : "nav.menu_open"
    )
  );
}


/**
 * Open the mobile navigation.
 */
function openMobileMenu() {
  if (
    !DOM.mobileNavigation ||
    !DOM.mobileMenuToggle
  ) {
    return;
  }

  DOM.mobileNavigation.hidden = false;

  DOM.mobileMenuToggle.setAttribute(
    "aria-expanded",
    "true"
  );

  updateMobileMenuLabel();
}


/**
 * Close the mobile navigation.
 */
function closeMobileMenu() {
  if (
    !DOM.mobileNavigation ||
    !DOM.mobileMenuToggle
  ) {
    return;
  }

  DOM.mobileNavigation.hidden = true;

  DOM.mobileMenuToggle.setAttribute(
    "aria-expanded",
    "false"
  );

  updateMobileMenuLabel();
}


/**
 * Toggle the mobile navigation.
 */
function toggleMobileMenu() {
  if (!DOM.mobileMenuToggle) return;

  const isExpanded =
    DOM.mobileMenuToggle.getAttribute(
      "aria-expanded"
    ) === "true";

  if (isExpanded) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}


/**
 * Initialize mobile navigation behavior.
 */
function initializeMobileNavigation() {
  if (
    !DOM.mobileMenuToggle ||
    !DOM.mobileNavigation
  ) {
    return;
  }

  DOM.mobileMenuToggle.addEventListener(
    "click",
    toggleMobileMenu
  );

  /*
   * Close the menu when clicking outside.
   */
  document.addEventListener("click", (event) => {
    const clickedToggle =
      DOM.mobileMenuToggle.contains(event.target);

    const clickedNavigation =
      DOM.mobileNavigation.contains(event.target);

    if (
      !clickedToggle &&
      !clickedNavigation &&
      !DOM.mobileNavigation.hidden
    ) {
      closeMobileMenu();
    }
  });

  /*
   * Escape key support.
   */
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !DOM.mobileNavigation.hidden
    ) {
      closeMobileMenu();
      DOM.mobileMenuToggle.focus();
    }
  });

  /*
   * Reset the mobile menu when switching
   * to desktop layout.
   */
  window.addEventListener("resize", () => {
    if (
      window.innerWidth >=
      CONFIG.mobileBreakpoint
    ) {
      closeMobileMenu();
    }
  });

  updateMobileMenuLabel();
}


/* =========================================================
   07. SMOOTH ANCHOR SCROLLING
   ========================================================= */

/**
 * Respect the user's reduced-motion preference.
 */
function prefersReducedMotion() {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
}


/**
 * Scroll smoothly to internal page anchors.
 */
function initializeSmoothScrolling() {
  DOM.internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");

      if (
        !href ||
        href === "#" ||
        !href.startsWith("#")
      ) {
        return;
      }

      const targetId = href.slice(1);

      const target = document.getElementById(
        targetId
      );

      if (!target) return;

      event.preventDefault();

      /*
       * Close mobile navigation before scrolling.
       */
      closeMobileMenu();

      target.scrollIntoView({
        behavior: prefersReducedMotion()
          ? "auto"
          : "smooth",

        block: "start"
      });

      /*
       * Update the URL fragment without
       * triggering another browser jump.
       */
      if (window.history.replaceState) {
        window.history.replaceState(
          null,
          "",
          href
        );
      }

      /*
       * Keep keyboard navigation predictable.
       */
      if (
        target.hasAttribute("tabindex") === false &&
        !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(
          target.tagName
        )
      ) {
        target.setAttribute("tabindex", "-1");
      }

      target.focus({
        preventScroll: true
      });
    });
  });
}


/* =========================================================
   08. COPY EMAIL
   ========================================================= */

/**
 * Clear clipboard feedback and its timer.
 */
function clearCopyFeedback() {
  if (feedbackTimeout !== null) {
    clearTimeout(feedbackTimeout);
    feedbackTimeout = null;
  }

  if (!DOM.copyEmailFeedback) return;

  DOM.copyEmailFeedback.textContent = "";

  DOM.copyEmailFeedback.classList.remove(
    "is-error"
  );
}


/**
 * Display localized clipboard feedback.
 */
function showCopyFeedback(success) {
  if (!DOM.copyEmailFeedback) return;

  clearCopyFeedback();

  const messageKey = success
    ? "contact.email_copied"
    : "contact.email_error";

  DOM.copyEmailFeedback.textContent =
    translate(messageKey);

  DOM.copyEmailFeedback.classList.toggle(
    "is-error",
    !success
  );

  feedbackTimeout = window.setTimeout(() => {
    clearCopyFeedback();
  }, CONFIG.feedbackDuration);
}


/**
 * Clipboard fallback for browsers where
 * navigator.clipboard is unavailable.
 *
 * This uses a temporary textarea and the
 * legacy copy command.
 */
function fallbackCopyText(text) {
  const textarea = document.createElement(
    "textarea"
  );

  textarea.value = text;

  textarea.setAttribute(
    "readonly",
    ""
  );

  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  textarea.style.opacity = "0";

  document.body.appendChild(textarea);

  const previousFocus = document.activeElement;

  let copied = false;

  try {
    textarea.focus();
    textarea.select();

    copied = document.execCommand("copy");
  } catch (error) {
    copied = false;
  } finally {
    textarea.remove();

    if (
      previousFocus &&
      typeof previousFocus.focus === "function"
    ) {
      previousFocus.focus({
        preventScroll: true
      });
    }
  }

  return copied;
}


/**
 * Copy the portfolio email address.
 */
async function copyEmail() {
  const email =
    DOM.copyEmailButton?.dataset.email ||
    CONFIG.email;

  let success = false;

  /*
   * Modern Clipboard API.
   */
  if (
    navigator.clipboard &&
    window.isSecureContext
  ) {
    try {
      await navigator.clipboard.writeText(email);
      success = true;
    } catch (error) {
      console.warn(
        "Clipboard API failed:",
        error
      );
    }
  }

  /*
   * Fallback for unsupported environments.
   */
  if (!success) {
    success = fallbackCopyText(email);
  }

  showCopyFeedback(success);
}


/**
 * Initialize the copy-email button.
 */
function initializeCopyEmail() {
  if (!DOM.copyEmailButton) return;

  DOM.copyEmailButton.addEventListener(
    "click",
    copyEmail
  );
}


/* =========================================================
   09. SCROLL REVEAL
   ========================================================= */

/**
 * Reveal elements when they enter the viewport.
 *
 * The animation is intentionally subtle:
 * small vertical movement and a soft fade.
 */
function initializeScrollReveal() {
  const revealElements = document.querySelectorAll(
    [
      ".hero-card",
      ".facts-card",
      ".section-heading",
      ".project-card",
      ".experience-card",
      ".stack-card",
      ".contact-card"
    ].join(", ")
  );

  /*
   * Avoid hiding content when motion is reduced
   * or IntersectionObserver is unsupported.
   */
  if (
    prefersReducedMotion() ||
    !("IntersectionObserver" in window)
  ) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add(
          "is-visible"
        );

        /*
         * Reveal only once.
         */
        currentObserver.unobserve(
          entry.target
        );
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -40px 0px",
      threshold: 0.08
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}


/* =========================================================
   10. ACTIVE NAVIGATION
   ========================================================= */

/**
 * Highlight the navigation link matching
 * the currently visible section.
 */
function initializeActiveNavigation() {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const navLinks = document.querySelectorAll(
    '.navbar__links a[href^="#"]'
  );

  const sectionMap = new Map();

  navLinks.forEach((link) => {
    const targetId = link.getAttribute(
      "href"
    )?.slice(1);

    if (targetId) {
      sectionMap.set(targetId, link);
    }
  });

  const visibleSections = new Map();

  function updateActiveLink() {
    let activeId = null;
    let highestRatio = 0;

    visibleSections.forEach((ratio, id) => {
      if (ratio > highestRatio) {
        highestRatio = ratio;
        activeId = id;
      }
    });

    navLinks.forEach((link) => {
      const isActive =
        link === sectionMap.get(activeId);

      link.classList.toggle(
        "is-current",
        isActive
      );

      if (isActive) {
        link.setAttribute(
          "aria-current",
          "location"
        );
      } else {
        link.removeAttribute(
          "aria-current"
        );
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const sectionId = entry.target.id;

        if (entry.isIntersecting) {
          visibleSections.set(
            sectionId,
            entry.intersectionRatio
          );
        } else {
          visibleSections.delete(sectionId);
        }
      });

      updateActiveLink();
    },
    {
      root: null,
      rootMargin: "-15% 0px -55% 0px",
      threshold: [0, 0.1, 0.25, 0.5, 0.75]
    }
  );

  DOM.sections.forEach((section) => {
    if (sectionMap.has(section.id)) {
      observer.observe(section);
    }
  });
}


/* =========================================================
   11. TRANSLATION VALIDATION
   ========================================================= */

/**
 * Development helper.
 *
 * Checks that every data-i18n and
 * data-i18n-aria-label key in index.html
 * exists in both dictionaries.
 *
 * Warnings appear only in the browser console.
 */
function validateTranslations() {
  const elements = document.querySelectorAll(
    "[data-i18n], [data-i18n-aria-label]"
  );

  const usedKeys = new Set();

  elements.forEach((element) => {
    const textKey = element.getAttribute(
      "data-i18n"
    );

    const ariaKey = element.getAttribute(
      "data-i18n-aria-label"
    );

    if (textKey) {
      usedKeys.add(textKey);
    }

    if (ariaKey) {
      usedKeys.add(ariaKey);
    }
  });

  CONFIG.supportedLanguages.forEach((language) => {
    usedKeys.forEach((key) => {
      if (
        !Object.prototype.hasOwnProperty.call(
          translations[language],
          key
        )
      ) {
        console.warn(
          `[i18n] Missing "${key}" in "${language}"`
        );
      }
    });
  });
}


/* =========================================================
   12. INITIALIZATION
   ========================================================= */

/**
 * Initialize the portfolio after the DOM
 * is fully available.
 */
function initializePortfolio() {
  validateTranslations();

  initializeLanguage();

  initializeMobileNavigation();

  initializeSmoothScrolling();

  initializeCopyEmail();

  initializeScrollReveal();

  initializeActiveNavigation();
}


/*
 * script.js is loaded with defer in index.html.
 * This check also supports alternative loading.
 */
if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializePortfolio,
    { once: true }
  );
} else {
  initializePortfolio();
}