// ==============================
// Demo Bilgiler
// ==============================

const infoButton = document.getElementById("demo-info-button");
const infoPanel = document.getElementById("demo-info");

if (infoButton && infoPanel) {

    infoButton.addEventListener("click", () => {

        infoPanel.hidden = !infoPanel.hidden;
        infoButton.setAttribute("aria-expanded", String(!infoPanel.hidden));

    });

}

// ==============================
// Seçilen modeli kaydet
// ==============================

document.querySelectorAll("[data-choice]").forEach(item => {

    item.addEventListener("click", () => {

        const choice = item.dataset.choice?.trim();

        if (choice) {
            localStorage.setItem("selectedModelExample", choice);
        }

    });

});