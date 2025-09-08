function myWebComponent() {
    this.apiUrl = "/api"
}

myWebComponent.prototype.list = function (cb) {
    fetch(`${this.apiUrl}/list`).then(res => {
        if (!res.ok) throw new Error("Error listando webs.")
        return res.json()
    }).then(data => {
        const pages = Array.isArray(data.webs) ? data.webs : []
        return cb(pages)
    }).catch(err => {
        cb([])
    })
}

myWebComponent.prototype.get = function (id, cb) {
    fetch(`${this.apiUrl}/get/${id}`).then(res => {
        if (!res.ok) throw new Error("Error obteniendo web.")
        return res.json()
    }).then(data => {
        if (data.success) { cb(data) }
    }).catch(err => {
        console.error("Error obteniendo web: ", err)
        cb(null)
    })
}

myWebComponent.prototype.new = function (newData, cb) {
    const { id, content } = newData
    if (!id || !content) return cb({ success: false, error: "ID y contenido son requeridos." })
    fetch(`${this.apiUrl}/new`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id, content: content })
    }).then(res => {
        return res.json()
    }).then(data => {
        if (data.success) { cb(data) }
    }).catch(err => {
        console.error("Error creando web: ", err)
        cb({ success: false, error: err.message })
    })
}

myWebComponent.prototype.edit = function (id, content, cb) {
    if (!id || !content) return cb({ success: false, error: "ID y contenido son requeridos." })
    fetch(`${this.apiUrl}/edit/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id, content: content })
    }).then(response => {
        const data = response.json()
        return ({ status: response.status, data: data })
    })
        .then(res => cb(res)).catch(err => {
            console.error("Error editando web: ", err)
            cb({ success: false, error: err.message })
        })
}

myWebComponent.prototype.delete = function (id, cb) {
    if (!id) return cb({ success: false, error: "ID es requerido." })
    fetch(`${this.apiUrl}/delete/${id}`, {
        method: "DELETE"
    }).then(async res => {
        return res.json().then(data => ({
            status: res.status, data: data
        })).then(res => { cb(res.data) })
    })
}

window.myWebComponent = myWebComponent;