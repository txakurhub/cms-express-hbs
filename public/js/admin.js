document.addEventListener("DOMContentLoaded", function () {

    const webManager = new myWebComponent();
    let currendEditId = null;

    function loadPages() {
        const pagesList = document.getElementById("pagesList");
        pagesList.innerHTML = "<p>Cargando...</p>"

        webManager.list(function (pages) {
            if (pages.length === 0) {
                pagesList.innerHTML = "<p>No hay páginas para mostrar.</p>"
                return;
            }
            let html = "";

            pages.forEach(p => {
                if (p.id === "main") return;
                html += `<div>
                <div>
                <strong>${p.id}</strong>
                <small>${p.file}</small>
                </div>
                <div>
                <button class="btn-primary" onclick="viewPage('${p.id}')">Ver</button>
                <button class="btn-secondary" onclick="editPage('${p.id}')">Editar</button>
                <button class="btn-secondary" onclick="deletePage('${p.id}')">Eliminar</button>
                </div>
                </div>`
            })
            pagesList.innerHTML = html
        })
    }
    function createPage() {
        const idInput = document.getElementById("newPage")
        const contentInput = document.getElementById("newContent")

        const id = idInput.value.trim()
        const content = contentInput.value.trim()

        if (!id || !content) {
            alert("ID y contenido son requeridos.");
            return;
        }
        if (!/^[a-zA-Z0-9_-]+/.test(id)) {
            alert("El ID sólo puede contener letras, números y guiones.")
            return;
        }
        const createBtn = document.getElementById("createBtn")
        createBtn.disabled = true;
        createBtn.textContent = "Creando..."

        webManager.new({ id: id, content: content }, function (result) {
            createBtn.disabled = false
            createBtn.textContent = "Crear";

            if (result.success) {
                alert("Página creada con éxito");
                idInput.value = ""
                contentInput.value = ""
                loadPages();
            } else {
                alert(`Error: ${result.error || "Error al crear la página"}`)
            }
        })
    }
    window.viewPage = function (id) {
        window.open(`/${id}`, "_blank")
    }
    window.editPage = function (id) {
        console.log("window.editPage: ", id)
        currendEditId = id
        const modal = document.getElementById("editModal");
        const editRoute = document.getElementById("editRoute");
        const editContent = document.getElementById("editContent");

        editRoute.textContent = id;
        editContent.value = "Cargando..."
        modal.style.display = "flex"

        webManager.get(id, function (data) {
            if (data && data.content) { editContent.value = data.content; }
            else { editContent.value = ""; alert("Error cargando contenido.") }
        })
    }
    function saveEdit() {
        if (!currendEditId) return;
        const editContent = document.getElementById("editContent");
        const content = editContent.value.trim();
        if (!content) {
            alert("El contenido no puede estar vacío.");
            return;
        }
        const saveBtn = document.getElementById("saveBtn");
        saveBtn.disabled = true;
        saveBtn.textContent = "Guardando...";

        webManager.edit(currendEditId, content, function (result) {
            console.log("webManager.edit: ", content, result)
            saveBtn.disabled = false;
            saveBtn.textContent = "Guardar";

            if (result.status === 200) {
                alert("Contenido editado con éxito.")
                closeModal();
                loadPages();
            } else {
                alert(`Error: ${result.error || "Error al editar la página"}`)
            }
        })
    }
    window.deletePage = function (id) {
        if (!confirm(`Está seguro que desea eliminar ${id}?`)) return;
        webManager.delete(id, function (result) {
            if (result.success) {
                alert("Página eliminada con éxito.")
                loadPages();
            } else {
                alert(`Error: ${result.error || "Error al eliminar la página"}`)
            }
        })
    }
    function closeModal() {
        const modal = document.getElementById("editModal");
        modal.style.display = "none";
        currendEditId = null
    }

    document.getElementById("createBtn").addEventListener("click", createPage)
    document.getElementById("saveBtn").addEventListener("click", saveEdit)
    document.getElementById("cancelBtn").addEventListener("click", closeModal)

    document.getElementById("newPage").addEventListener("keypress", function (e) {
        if (e.key === "Enter") document.getElementById("newContent").focus();
    })
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeModal();
    })
    document.getElementById("editModal").addEventListener("click", function (e) {
        if (e.target === this) closeModal();
    })
    loadPages()
})