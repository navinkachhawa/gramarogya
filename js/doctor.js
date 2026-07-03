(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    renderDoctors(8);
    renderCategories();
    document.getElementById("showMoreDoctors")?.addEventListener("click", () => renderDoctors(50));
  });

  function renderDoctors(limit) {
    const { doctors } = window.GramArogya.data;
    const grid = document.getElementById("doctorGrid");
    if (!grid) return;
    grid.innerHTML = doctors.slice(0, limit).map((doctor) => `
      <article class="doctor-card">
        <div class="doctor-top">
          <span class="avatar">${doctor.photo}</span>
          <div>
            <h3>${doctor.name}</h3>
            <p class="meta">${doctor.qualification} • ${doctor.experience} yrs • ${doctor.language}</p>
          </div>
          <span class="rating">★ ${doctor.rating}</span>
        </div>
        <div class="pill-row">
          <span class="pill">${doctor.specialization}</span>
          <span class="pill">${doctor.availability}</span>
          <span class="pill">${doctor.distance}</span>
          <span class="pill">${doctor.consultationFee === 0 ? "Free" : `₹${doctor.consultationFee}`}</span>
        </div>
        <p><strong>${doctor.hospital}</strong></p>
        <div class="card-actions">
          <button class="primary-button compact">Book</button>
          <button class="secondary-button compact">Video</button>
          <button class="ghost-button compact">Call</button>
          <button class="ghost-button compact">Share</button>
        </div>
      </article>
    `).join("");
  }

  function renderCategories() {
    const strip = document.getElementById("categoryStrip");
    strip.innerHTML = window.GramArogya.data.specializations.map((category) => `<button type="button">${category}</button>`).join("");
  }
})();
