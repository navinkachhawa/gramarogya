(function () {
  "use strict";

  const districts = {
    Indore: ["Mhow", "Sanwer", "Depalpur"],
    Dhar: ["Badnawar", "Kukshi", "Manawar"],
    Khargone: ["Kasrawad", "Bhikangaon", "Maheshwar"],
    Barwani: ["Sendhwa", "Rajpur", "Pati"],
    Alirajpur: ["Jobat", "Sondwa", "Katthiwada"],
    Jhabua: ["Petlawad", "Thandla", "Meghnagar"],
    Khandwa: ["Pandhana", "Harsud", "Punasa"],
    Burhanpur: ["Nepanagar", "Khaknar", "Burhanpur"]
  };
  const villages = ["Rampura", "Bhilkhedi", "Semli", "Umariya", "Piploda", "Kalyanpura", "Chikalda", "Ratangarh", "Borkheda", "Badgaon"];
  const specializations = ["General Physician", "Cardiologist", "Orthopedic", "Neurologist", "ENT", "Dentist", "Dermatologist", "Gynecologist", "Pediatrician", "Psychiatrist", "Pulmonologist", "Ayurveda", "Homeopathy", "Nutritionist", "Physiotherapist", "Emergency Medicine"];
  const diseases = ["Fever", "Diabetes", "Blood Pressure", "Pregnancy", "Cough", "Snake Bite", "Heart Pain", "Child Vaccination", "Skin Allergy", "Joint Pain"];
  const symptoms = ["High fever", "Chest pain", "Breathing issue", "Dizziness", "Weakness", "Tooth pain", "Back pain", "Anxiety", "Rash", "Stomach pain"];
  const hospitalTypes = ["Government", "Private", "PHC", "CHC", "District Hospital", "Medical College", "Ayush"];
  const doctorNames = ["Asha Verma", "Rakesh Chouhan", "Meera Patel", "Irfan Khan", "Nidhi Sharma", "Sanjay Rathore", "Pooja Solanki", "Vivek Joshi", "Farah Siddiqui", "Mahesh Pawar", "Kavita Yadav", "Ritu Jain", "Anil Mandloi", "Seema Thakur", "Harish Bais"];
  const gradients = ["#0f8a5f,#1565c0", "#1565c0,#4b9be8", "#0f8a5f,#11a36d", "#d93025,#ff7a70", "#6c63ff,#0f8a5f"];

  function itemFrom(list, index) { return list[index % list.length]; }
  function initials(name) { return name.split(" ").map((part) => part[0]).join("").slice(0, 2); }
  function phone(index) { return `+91 9${(780000000 + index * 7919).toString().slice(0, 9)}`; }
  function districtByIndex(index) { return Object.keys(districts)[index % Object.keys(districts).length]; }

  const doctors = Array.from({ length: 50 }, (_, index) => {
    const district = districtByIndex(index);
    const name = `Dr. ${itemFrom(doctorNames, index)}`;
    const spec = itemFrom(specializations, index);
    return {
      id: index + 1,
      name,
      photo: initials(name.replace("Dr. ", "")),
      qualification: itemFrom(["MBBS", "BAMS", "BHMS", "MD Medicine", "MS Ortho", "DNB"], index),
      experience: 3 + (index % 21),
      specialization: spec,
      consultationFee: [0, 100, 300, 500, 1000][index % 5],
      hospital: `${itemFrom(["Arogya", "Seva", "Jeevan", "Sanjeevani", "Maa Narmada"], index)} Clinic, ${district}`,
      rating: (4 + ((index % 10) / 10)).toFixed(1),
      availability: index % 3 === 0 ? "24x7" : index % 3 === 1 ? "Open Now" : "Video Consultation",
      distance: `${(1.2 + (index % 18) * 0.7).toFixed(1)} KM`,
      phone: phone(index),
      language: index % 2 ? "Hindi, English" : "Hindi, Nimadi",
      district
    };
  });

  const hospitals = Array.from({ length: 30 }, (_, index) => {
    const district = districtByIndex(index);
    const type = itemFrom(hospitalTypes, index);
    return {
      id: index + 1,
      name: `${type} ${itemFrom(["Arogya Kendra", "Seva Hospital", "District Care", "Narmada Health", "Gram Clinic"], index)} ${district}`,
      address: `${itemFrom(villages, index)}, ${itemFrom(districts[district], index)}, ${district}, MP`,
      district,
      phone: phone(index + 80),
      departments: ["Emergency", itemFrom(specializations, index), itemFrom(specializations, index + 3)],
      emergency: index % 2 === 0,
      icu: index % 3 !== 0,
      beds: 12 + (index % 9) * 18,
      doctors: 4 + (index % 18),
      rating: (3.8 + ((index % 12) / 10)).toFixed(1),
      type,
      distance: `${(0.8 + (index % 20) * 0.9).toFixed(1)} KM`
    };
  });

  const medicalStores = Array.from({ length: 25 }, (_, index) => ({
    name: `${itemFrom(["Maa", "Jan", "Shri", "Narmada", "Arogya"], index)} Medical Store`,
    district: districtByIndex(index),
    distance: `${(0.4 + index * 0.45).toFixed(1)} KM`,
    rating: (4 + ((index % 8) / 10)).toFixed(1),
    phone: phone(index + 140),
    tags: [index % 2 ? "Home Delivery" : "24x7", "Emergency Medicines"]
  }));

  const janAushadhi = Array.from({ length: 20 }, (_, index) => ({
    name: `Pradhan Mantri Jan Aushadhi Kendra ${districtByIndex(index)}`,
    district: districtByIndex(index),
    distance: `${(0.7 + index * 0.6).toFixed(1)} KM`,
    medicines: 220 + index * 16,
    open: index % 4 !== 0,
    phone: phone(index + 190)
  }));

  const ambulances = Array.from({ length: 15 }, (_, index) => ({
    name: `${itemFrom(["108", "102", "Rapid", "Seva", "Arogya"], index)} Ambulance ${districtByIndex(index)}`,
    district: districtByIndex(index),
    eta: `${8 + (index % 18)} min`,
    distance: `${(1 + index * 0.8).toFixed(1)} KM`,
    phone: index % 2 ? "108" : phone(index + 230)
  }));

  const diagnostics = Array.from({ length: 20 }, (_, index) => ({
    name: `${itemFrom(["LifeLine", "Narmada", "Arogya", "Central", "Seva"], index)} ${index < 10 ? "Blood Bank" : "Diagnostic Lab"}`,
    district: districtByIndex(index),
    detail: index < 10 ? `${itemFrom(["A+", "B+", "O-", "AB+"], index)} available` : "CBC, X-Ray, Ultrasound",
    phone: phone(index + 260)
  }));

  window.GramArogya = {
    data: { districts, villages, specializations, diseases, symptoms, hospitalTypes, doctors, hospitals, medicalStores, janAushadhi, ambulances, diagnostics, gradients },
    helpers: { itemFrom, initials }
  };

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => document.getElementById("loader")?.classList.add("hidden"), 450);
    populateFilters();
    renderServices();
    renderStaticLists();
    setupNavigation();
    setupEmergency();
    setupUtilityButtons();
  });

  function populateFilters() {
    fillSelect("districtFilter", Object.keys(districts));
    fillSelect("tehsilFilter", Object.values(districts).flat());
    fillSelect("villageFilter", villages);
    fillSelect("typeFilter", specializations);
    fillSelect("diseaseFilter", diseases);
    fillSelect("symptomFilter", symptoms);
    fillSelect("hospitalTypeFilter", hospitalTypes);
  }
  function fillSelect(id, values) {
    const select = document.getElementById(id);
    if (!select) return;
    select.innerHTML = `<option>All</option>${values.map((value) => `<option>${value}</option>`).join("")}`;
  }

  function renderServices() {
    const services = ["Find Doctor", "Nearby Hospital", "Government Hospital", "Private Hospital", "Ayush Hospital", "Jan Aushadhi", "Medical Store", "Blood Bank", "Diagnostic Lab", "Ambulance", "Women's Health", "Child Care", "Pregnancy Care", "Vaccination", "Mental Health", "Senior Citizen", "Emergency Help", "Telemedicine", "Health Awareness"];
    const grid = document.getElementById("serviceGrid");
    if (!grid) return;
    grid.innerHTML = services.map((service, index) => `
      <button class="service-card" type="button" style="background: linear-gradient(135deg, color-mix(in srgb, ${gradients[index % gradients.length].split(",")[0]} 12%, var(--card)), var(--card));">
        <span class="service-icon">${service.split(" ").map((word) => word[0]).join("").slice(0, 2)}</span>
        <strong>${service}</strong>
        <small>${index % 3 === 0 ? "Open now near you" : index % 3 === 1 ? "Verified providers" : "Village friendly access"}</small>
      </button>`).join("");
  }

  function renderStaticLists() {
    renderArticles();
    renderSchemes();
    renderDiagnostics();
    renderTestimonials();
    renderFaqs();
  }
  function renderArticles() {
    const topics = ["Nutrition", "Pregnancy", "Child Care", "Snake Bite", "Heart Attack", "Stroke", "Diabetes", "Blood Pressure", "Mental Health", "Vaccination"];
    document.getElementById("articleGrid").innerHTML = topics.map((topic) => `<article class="article-card"><span></span><h3>${topic}</h3><p class="muted">Simple Hindi-first guidance, warning signs, and when to call emergency care.</p></article>`).join("");
  }
  function renderSchemes() {
    const schemes = ["Ayushman Bharat", "PM Jan Arogya", "Jan Aushadhi", "National Health Mission", "Village Health Camps", "Vaccination Drive"];
    document.getElementById("schemeList").innerHTML = schemes.map((scheme) => `<article class="scheme-item"><strong>${scheme}</strong><p class="muted">Eligibility, documents, nearest help desk, and camp updates.</p></article>`).join("");
  }
  function renderDiagnostics() {
    document.getElementById("diagnosticList").innerHTML = diagnostics.slice(0, 10).map((item) => `<article class="mini-card"><div><strong>${item.name}</strong><p class="muted">${item.district} • ${item.detail}</p></div><button class="ghost-button compact">Call</button></article>`).join("");
  }
  function renderTestimonials() {
    const reviews = [
      ["Sita Bai, Dhar", "I found a gynecologist and Jan Aushadhi medicine in one search."],
      ["Ramesh, Khargone", "The 108 button and hospital distance made emergency decisions faster."],
      ["Dr. Vivek, Indore", "The dashboard concept is easy for rural appointment management."]
    ];
    document.getElementById("testimonialGrid").innerHTML = reviews.map(([name, text]) => `<article class="testimonial-card"><strong>${name}</strong><p>${text}</p><span class="rating">★ 4.8</span></article>`).join("");
  }
  function renderFaqs() {
    const faqs = ["How do I find a free doctor?", "Can I call an ambulance directly?", "Are Jan Aushadhi medicines available?", "How does video consultation work?", "Can family members be added?"];
    document.getElementById("faqList").innerHTML = faqs.map((faq) => `<details class="faq-item"><summary>${faq}</summary><p class="muted">Use search, filters, or the emergency button. This demo is ready for backend integration.</p></details>`).join("");
  }

  function setupNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const links = document.getElementById("navLinks");
    toggle?.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links?.addEventListener("click", () => {
      links.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  }
  function setupEmergency() {
    const dialog = document.getElementById("emergencyDialog");
    document.querySelectorAll("[data-open-emergency]").forEach((button) => {
      button.addEventListener("click", () => dialog?.showModal());
    });
  }
  function setupUtilityButtons() {
    const toast = document.getElementById("toast");
    const notify = (message) => {
      toast.textContent = message;
      toast.classList.add("active");
      setTimeout(() => toast.classList.remove("active"), 2200);
    };
    document.addEventListener("click", (event) => {
      if (event.target.matches(".card-actions button, .mini-card button, .service-card, #applyFilters, #locationBtn")) notify("Demo action ready for backend integration");
    });
    const back = document.getElementById("backToTop");
    window.addEventListener("scroll", () => back.classList.toggle("visible", window.scrollY > 700));
    back.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
})();
