(function () {
  "use strict";

  const translations = {
    en: {
      loading: "Loading services...",
      navDoctors: "Doctors",
      navHospitals: "Hospitals",
      navJan: "Jan Aushadhi",
      navStores: "Medical Stores",
      navEmergency: "Emergency",
      navSchemes: "Health Schemes",
      navAbout: "About",
      navContact: "Contact",
      login: "Login",
      register: "Register",
      eyebrow: "Indore Division Rural Healthcare Discovery",
      tagline: "Stay fearless about health, because Gram Arogya is coming to your home.",
      currentLocation: "Current Location",
      emergency: "Emergency",
      findDoctor: "Find Doctor",
      findHospital: "Find Hospital",
      bookAppointment: "Book Appointment",
      smartFilters: "Smart Search Filters",
      filterTitle: "Find care near your village"
    },
    hi: {
      loading: "सेवा लोड हो रही है...",
      navDoctors: "डॉक्टर",
      navHospitals: "अस्पताल",
      navJan: "जन औषधि",
      navStores: "मेडिकल स्टोर",
      navEmergency: "आपातकाल",
      navSchemes: "स्वास्थ्य योजनाएं",
      navAbout: "परिचय",
      navContact: "संपर्क",
      login: "लॉगिन",
      register: "रजिस्टर",
      eyebrow: "इंदौर संभाग ग्रामीण स्वास्थ्य खोज",
      tagline: "अब स्वास्थ्य से रहो निडर, क्योंकि आ रहा है ग्राम आरोग्य आपके घर।",
      currentLocation: "वर्तमान स्थान",
      emergency: "आपातकाल",
      findDoctor: "डॉक्टर खोजें",
      findHospital: "अस्पताल खोजें",
      bookAppointment: "अपॉइंटमेंट",
      smartFilters: "स्मार्ट खोज फिल्टर",
      filterTitle: "अपने गांव के पास इलाज खोजें"
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("ga-theme");
    const savedLang = localStorage.getItem("ga-lang") || "hi";
    if (savedTheme === "dark") document.body.classList.add("dark");
    applyLanguage(savedLang);

    document.getElementById("themeToggle")?.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("ga-theme", document.body.classList.contains("dark") ? "dark" : "light");
    });
    document.getElementById("langToggle")?.addEventListener("click", () => {
      const next = document.documentElement.lang === "hi" ? "en" : "hi";
      applyLanguage(next);
      localStorage.setItem("ga-lang", next);
    });
  });

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      node.textContent = translations[lang][key] || translations.en[key] || node.textContent;
    });
  }
})();
