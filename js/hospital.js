(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    renderHospitals("All");
    renderJanAushadhi();
    renderStores();
    renderAmbulances();
    document.querySelectorAll("[data-hospital-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-hospital-tab]").forEach((item) => item.classList.remove("active"));
        tab.classList.add("active");
        renderHospitals(tab.dataset.hospitalTab);
      });
    });
  });

  function renderHospitals(type) {
    const grid = document.getElementById("hospitalGrid");
    const hospitals = window.GramArogya.data.hospitals.filter((hospital) => type === "All" || hospital.type === type).slice(0, 12);
    grid.innerHTML = hospitals.map((hospital) => `
      <article class="hospital-card">
        <div class="hospital-image">${hospital.type}</div>
        <h3>${hospital.name}</h3>
        <p class="muted">${hospital.address}</p>
        <div class="pill-row">
          <span class="pill">★ ${hospital.rating}</span>
          <span class="pill">${hospital.distance}</span>
          <span class="pill">${hospital.emergency ? "Emergency" : "OPD"}</span>
          <span class="pill">${hospital.icu ? "ICU" : "No ICU"}</span>
          <span class="pill">${hospital.beds} beds</span>
          <span class="pill">${hospital.doctors} doctors</span>
        </div>
        <p class="meta">${hospital.departments.join(" • ")}</p>
        <div class="card-actions">
          <button class="ghost-button compact">Phone</button>
          <button class="secondary-button compact">Map</button>
          <button class="ghost-button compact">Directions</button>
          <button class="primary-button compact">Book</button>
        </div>
      </article>
    `).join("");
  }

  function renderJanAushadhi() {
    document.getElementById("janList").innerHTML = window.GramArogya.data.janAushadhi.slice(0, 8).map((store) => `
      <article class="mini-card">
        <div><strong>${store.name}</strong><p class="muted">${store.district} • ${store.distance} • ${store.medicines} medicines • ${store.open ? "Open" : "Closed"}</p></div>
        <button class="ghost-button compact">Directions</button>
      </article>
    `).join("");
  }

  function renderStores() {
    document.getElementById("storeList").innerHTML = window.GramArogya.data.medicalStores.slice(0, 8).map((store) => `
      <article class="mini-card">
        <div><strong>${store.name}</strong><p class="muted">${store.district} • ${store.distance} • ★ ${store.rating} • ${store.tags.join(", ")}</p></div>
        <button class="ghost-button compact">Call</button>
      </article>
    `).join("");
  }

  function renderAmbulances() {
    document.getElementById("ambulanceGrid").innerHTML = window.GramArogya.data.ambulances.slice(0, 6).map((item) => `
      <article class="mini-card">
        <div><strong>${item.name}</strong><p class="muted">${item.district} • ETA ${item.eta} • ${item.distance}</p></div>
        <button class="danger-button compact">Call</button>
      </article>
    `).join("");
  }
})();
