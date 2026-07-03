(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("searchInput");
    const suggestions = document.getElementById("suggestions");
    const terms = [
      ...window.GramArogya.data.doctors.map((doctor) => doctor.name),
      ...window.GramArogya.data.hospitals.map((hospital) => hospital.name),
      ...window.GramArogya.data.specializations,
      ...window.GramArogya.data.diseases,
      ...window.GramArogya.data.villages
    ];

    input?.addEventListener("input", () => {
      const value = input.value.trim().toLowerCase();
      if (!value) {
        suggestions.classList.remove("active");
        suggestions.innerHTML = "";
        return;
      }
      const matches = terms.filter((term) => term.toLowerCase().includes(value)).slice(0, 7);
      suggestions.innerHTML = matches.map((match) => `<button type="button" role="option">${match}</button>`).join("");
      suggestions.classList.toggle("active", matches.length > 0);
    });

    suggestions?.addEventListener("click", (event) => {
      if (!event.target.matches("button")) return;
      input.value = event.target.textContent;
      suggestions.classList.remove("active");
      document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("globalSearch")?.addEventListener("submit", (event) => {
      event.preventDefault();
      document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
    });
  });
})();
