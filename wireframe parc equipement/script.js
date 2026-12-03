
/* =========================================
   1. MODELE DE DONNEES : 15 EQUIPEMENTS
========================================= */

const equipmentData = [
  { id: 1, name: "API-01", type: "Serveur", online: true, temperature: 42, usage: 65 },
  { id: 2, name: "DB-01", type: "Base de données", online: false, temperature: 0, usage: 0 },
  { id: 3, name: "GPU-01", type: "Calcul", online: true, temperature: 78, usage: 92 },
  { id: 4, name: "API-02", type: "Serveur", online: true, temperature: 54, usage: 37 },
  { id: 5, name: "CACHE-01", type: "Cache", online: true, temperature: 38, usage: 24 },
  { id: 6, name: "WORKER-01", type: "Traitement", online: false, temperature: 0, usage: 0 },
  { id: 7, name: "GPU-02", type: "Calcul", online: true, temperature: 65, usage: 88 },
  { id: 8, name: "DB-02", type: "Base de données", online: true, temperature: 45, usage: 56 },

  // Nouveaux équipements
  { id: 9, name: "API-03", type: "Serveur", online: true, temperature: 61, usage: 72 },
  { id: 10, name: "DB-03", type: "Base de données", online: true, temperature: 72, usage: 84 },
  { id: 11, name: "GPU-03", type: "Calcul", online: false, temperature: 0, usage: 0 },
  { id: 12, name: "CACHE-02", type: "Cache", online: true, temperature: 41, usage: 35 },
  { id: 13, name: "WORKER-02", type: "Traitement", online: true, temperature: 68, usage: 91 },
  { id: 14, name: "NAS-01", type: "Stockage", online: true, temperature: 48, usage: 57 },
  { id: 15, name: "ROUTER-01", type: "Réseau", online: false, temperature: 0, usage: 0 }
];


/* =========================================
   2. SEUILS DES ANOMALIES
========================================= */

const TEMP_THRESHOLD = 75;
const USAGE_THRESHOLD = 90;

function isAnomaly(equipment) {
  return equipment.online && (
    equipment.temperature >= TEMP_THRESHOLD ||
    equipment.usage >= USAGE_THRESHOLD
  );
}


/* =========================================
   3. RECUPERATION DES ELEMENTS HTML
========================================= */

const equipmentList = document.getElementById("equipment-list");
const search = document.getElementById("search");
const filter = document.getElementById("filter");


/* =========================================
   4. AFFICHAGE DES EQUIPEMENTS
========================================= */

function displayEquipments() {
  const searchValue = search.value.toLowerCase();
  const filterValue = filter.value;

  const filteredEquipments = equipmentData.filter(equipment => {
    const matchesSearch =
      equipment.name.toLowerCase().includes(searchValue) ||
      equipment.type.toLowerCase().includes(searchValue) ||
      equipment.id.toString().includes(searchValue);

    let matchesFilter = true;

    if (filterValue === "online") {
      matchesFilter = equipment.online;
    }

    if (filterValue === "offline") {
      matchesFilter = !equipment.online;
    }

    if (filterValue === "anomaly") {
      matchesFilter = isAnomaly(equipment);
    }

    return matchesSearch && matchesFilter;
  });

  equipmentList.innerHTML = "";

  filteredEquipments.forEach(equipment => {
    const anomaly = isAnomaly(equipment);

    let statusClass = equipment.online ? "online" : "offline";
    let statusText = equipment.online ? "En ligne" : "Hors ligne";

    if (anomaly) {
      statusClass = "anomaly";
      statusText = "Anomalie";
    }

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${equipment.id}</td>
      <td><strong>${equipment.name}</strong></td>
      <td>${equipment.type}</td>

      <td>
        <span class="status ${statusClass}">
          ${statusText}
        </span>
      </td>

      <td>
        <span class="temperature ${
          equipment.temperature >= TEMP_THRESHOLD ? "high" : ""
        }">
          ${equipment.temperature} °C
        </span>
      </td>

      <td>
        <div class="usage-cell">
          <div class="usage-track">
            <div class="usage-fill ${
              equipment.usage >= USAGE_THRESHOLD ? "high" : ""
            }" style="width: ${equipment.usage}%"></div>
          </div>
          <span>${equipment.usage} %</span>
        </div>
      </td>

      <td>
        <button
          class="action ${equipment.online ? "stop" : "start"}"
          data-id="${equipment.id}"
          type="button"
        >
          ${equipment.online ? "Arrêter" : "Démarrer"}
        </button>
      </td>
    `;

    equipmentList.appendChild(row);
  });

  const noResults = document.getElementById("no-results");

  if (noResults) {
    noResults.hidden = filteredEquipments.length !== 0;
  }
}


/* =========================================
   5. MISE A JOUR DES STATISTIQUES
========================================= */

function updateStatistics() {
  const total = equipmentData.length;

  const running = equipmentData.filter(
    equipment => equipment.online
  ).length;

  const stopped = total - running;

  const anomalies = equipmentData.filter(
    equipment => isAnomaly(equipment)
  ).length;

  document.getElementById("total").textContent = total;
  document.getElementById("running").textContent = running;
  document.getElementById("stopped").textContent = stopped;
  document.getElementById("errors").textContent = anomalies;

  const anomalyTitle = document.getElementById("anomaly-title");
  const anomalyMessage = document.getElementById("anomaly-message");

  if (anomalies > 0) {
    anomalyTitle.textContent = `${anomalies} anomalie(s) détectée(s)`;

    anomalyMessage.textContent =
      "Certains équipements dépassent les seuils de température ou d'utilisation.";
  } else {
    anomalyTitle.textContent = "Aucune anomalie détectée";

    anomalyMessage.textContent =
      "Tous les équipements en ligne fonctionnent dans les seuils définis.";
  }
}


/* =========================================
   6. DEMARRER / ARRETER UN EQUIPEMENT
========================================= */

equipmentList.addEventListener("click", function(event) {
  const button = event.target.closest("button[data-id]");

  if (!button) return;

  const id = Number(button.dataset.id);

  const equipment = equipmentData.find(
    item => item.id === id
  );

  if (!equipment) return;

  equipment.online = !equipment.online;

  // Simulation des valeurs des capteurs
  if (!equipment.online) {
    equipment.temperature = 0;
    equipment.usage = 0;
  } else {
    equipment.temperature = 35 + Math.floor(Math.random() * 35);
    equipment.usage = 20 + Math.floor(Math.random() * 60);
  }

  refreshDashboard();
});


/* =========================================
   7. RECHERCHE ET FILTRES
========================================= */

search.addEventListener("input", displayEquipments);

filter.addEventListener("change", displayEquipments);


/* =========================================
   8. AFFICHER UNIQUEMENT LES ANOMALIES
========================================= */

function filterAnomalies() {
  filter.value = "anomaly";

  displayEquipments();

  document.getElementById("equipements").scrollIntoView({
    behavior: "smooth"
  });
}


/* =========================================
   9. ACTUALISATION DU TABLEAU DE BORD
========================================= */

function refreshDashboard() {
  displayEquipments();
  updateStatistics();
}


/* =========================================
   10. MODE DALTONIEN
========================================= */

const colorblindToggle = document.getElementById("colorblind-toggle");

if (colorblindToggle) {
  colorblindToggle.addEventListener("click", function() {
    const enabled = document.body.classList.toggle("colorblind-mode");

    colorblindToggle.setAttribute("aria-pressed", enabled);

    if (enabled) {
      colorblindToggle.textContent = "◉ Mode daltonien activé";
      colorblindToggle.title = "Désactiver le mode daltonien";
    } else {
      colorblindToggle.textContent = "◉ Mode daltonien";
      colorblindToggle.title = "Activer le mode daltonien";
    }
  });
}


/* =========================================
   11. BOUTON RETOUR EN HAUT
========================================= */

const backToTop = document.getElementById("back-to-top");

if (backToTop) {
  window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", function() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


/* =========================================
   12. INITIALISATION
========================================= */

refreshDashboard();
