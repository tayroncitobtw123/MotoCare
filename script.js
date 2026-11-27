
/* Motocare - JAVASCRIPT */

/* MENU HAMBURGUESA */

const hamburgerButton = document.getElementById("hamburger-button");
const navigation = document.getElementById("main-navigation");

hamburgerButton.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

/* CERRAR MENU AL SELECCIONAR UNA OPCION */

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});

/* HISTORIAL DE MANTENIMIENTOS */

const maintenanceForm = document.getElementById("maintenance-form");
const maintenanceHistory = document.getElementById("maintenance-history");
const formMessage = document.getElementById("form-message");
const clearHistoryButton = document.getElementById("clear-history");

const STORAGE_KEY = "motocare-maintenance-records";

/* OBTENER REGISTROS GUARDADOS */

function getMaintenanceRecords() {

    const records = localStorage.getItem(STORAGE_KEY);

    return records ? JSON.parse(records) : [];

}

/* GUARDAR REGISTROS */

function saveMaintenanceRecords(records) {

    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));

}

/* ESCAPAR TEXTO HTML */

function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}

/* MOSTRAR HISTORIAL */

function renderMaintenanceHistory() {

    const records = getMaintenanceRecords();

    if (records.length === 0) {

        maintenanceHistory.innerHTML = `
            <div class="empty-history">
                <p>Aún no tienes mantenimientos registrados.</p>
                <p>Cuando registres uno, aparecerá aquí.</p>
            </div>
        `;

        return;

    }

    maintenanceHistory.innerHTML = records.map(record => {

        const formattedDate = record.date
            ? new Date(record.date + "T00:00:00").toLocaleDateString("es-PE")
            : "Sin fecha";

        const servicesHTML = record.services.length > 0
            ? record.services.map(service => escapeHTML(service)).join(", ")
            : "No especificados";

        return `
            <article class="history-card">

                <div>
                    <h3>${escapeHTML(record.motorcycle)}</h3>
                    <p class="history-type">${escapeHTML(record.type)}</p>
                </div>

                <div>
                    <p><strong>Fecha:</strong> ${formattedDate}</p>
                    <p><strong>Kilometraje:</strong>
                    ${escapeHTML(record.kilometers)} km</p>
                </div>

                <div>
                    <p><strong>Responsable:</strong>
                    ${escapeHTML(record.owner)}</p>

                    <p><strong>Realizado en:</strong>
                    ${escapeHTML(record.location)}</p>
                </div>

                <div>
                    <p><strong>Servicios:</strong> ${servicesHTML}</p>
                </div>

                <div class="history-notes">
                    <p><strong>Observaciones:</strong>
                    ${escapeHTML(record.notes || "Sin observaciones")}</p>
                </div>

            </article>
        `;

    }).join("");

}

/* REGISTRAR MANTENIMIENTO */

maintenanceForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const owner = document.getElementById("owner-name").value.trim();

    const motorcycle = document.getElementById("motorcycle-model").value.trim();

    const type = document.getElementById("maintenance-type").value;

    const date = document.getElementById("maintenance-date").value;

    const kilometers = document.getElementById("kilometers").value;

    const location = document.querySelector(
        'input[name="maintenance-location"]:checked'
    ).value;

    const services = Array.from(
        document.querySelectorAll('input[name="services"]:checked')
    ).map(input => input.value);

    const notes = document.getElementById("maintenance-notes").value.trim();

    const record = {
        owner,
        motorcycle,
        type,
        date,
        kilometers,
        location,
        services,
        notes
    };

    const records = getMaintenanceRecords();

    records.unshift(record);

    saveMaintenanceRecords(records);

    renderMaintenanceHistory();

    formMessage.textContent = "Mantenimiento registrado correctamente.";

    formMessage.style.color = "#16a34a";

    maintenanceForm.reset();

    setTimeout(() => {

        formMessage.textContent = "";

    }, 4000);

});

/* ELIMINAR HISTORIAL */

clearHistoryButton.addEventListener("click", function() {

    const records = getMaintenanceRecords();

    if (records.length === 0) {

        alert("No hay registros que eliminar.");

        return;

    }

    const confirmation = confirm(
        "¿Estás seguro de que deseas eliminar todos los mantenimientos?"
    );

    if (confirmation) {

        localStorage.removeItem(STORAGE_KEY);

        renderMaintenanceHistory();

        alert("El historial ha sido eliminado.");

    }

});

/* FECHA POR DEFECTO */

const dateInput = document.getElementById("maintenance-date");

const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.value = localDate;

/* CARGAR HISTORIAL AL ABRIR LA PAGINA */

renderMaintenanceHistory();
