document.addEventListener("DOMContentLoaded", function () {
    const webManager = new myWebComponent();
    function loadPages() {
        const pagesList = document.getElementById("mainList");
        pagesList.innerHTML = "<p>Cargando...</p>"

        webManager.list(function (pages) {
            if (pages.length === 0) {
                pagesList.innerHTML = "<p>No hay páginas para mostrar.</p>"
                return;
            }
            let html = "";

            pages.forEach(p => {
                if (p.id === "main") return;
                html += `<div class="main-card">
                <div>
                <strong>${p.id}</strong>
                </div>
                <div>
                <small>${p.file}</small>
                </div>
                <div>
                <a class="btn-primary" href="${p.id}">Ver</a>
                </div>
                </div>`
            })
            pagesList.innerHTML = html
        })
    }
    loadPages()
})