
document.addEventListener("DOMContentLoaded", () => {

    // HOLIDAY CLOSURE SETTINGS
    const promotion = {
        enabled: true,
        id: "holiday-closure-2026-v2",
        image: "images/promotions/Holiday-Closure-at-Restaurant-Dalmacija2.png",
        alt: "Restaurant Dalmacija: Geschlossen vom 21.12.2026 bis 31.12.2026. Ab 01.01.2027 wieder geöffnet."
    };

    if (!promotion.enabled) return;

    // Show only once per browser session
    const storageKey = `promotion-seen-${promotion.id}`;

    if (sessionStorage.getItem(storageKey) === "true") return;

    // Create Bootstrap modal
    const modalHTML = `
        <div
            class="modal fade promo-popup"
            id="promotionModal"
            tabindex="-1"
            aria-labelledby="promotionTitle"
            aria-hidden="true"
        >
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">

                    <h2 id="promotionTitle" class="visually-hidden">
                        Öffnungszeiten über die Feiertage
                    </h2>

                    <button
                        type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Schließen"
                    ></button>

                    <img class="promo-image" alt="">

                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHTML);

    const modalElement = document.getElementById("promotionModal");
    const image = modalElement.querySelector(".promo-image");

    image.alt = promotion.alt;

    // Open popup when image is loaded
    image.addEventListener("load", () => {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();

        modalElement.addEventListener("shown.bs.modal", () => {
            sessionStorage.setItem(storageKey, "true");
        }, { once: true });

    }, { once: true });

    image.addEventListener("error", () => {
        console.error("Holiday closure image could not be loaded.");
    }, { once: true });

    image.src = promotion.image;

});
