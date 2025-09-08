const express = require("express")
const myWeb = require("../myweb")

const router = express.Router()

//get list
router.get("/list", async (req, res) => {
    try {
        const pages = await myWeb.list()
        res.json({ success: true, webs: pages })
    } catch (error) {
        console.error("Error listando webs: ", error)
        res.status(500).json({ success: false, error: error.message })
    }
})

//get
router.get("/get/:id", async (req, res) => {
    const id = req.params.id
    try {
        const content = await myWeb.getContent(id)
        res.json({ success: true, id: id, content: content })
    } catch (error) {
        console.error("Error obteniendo web: ", error)
        res.status(404).json({ success: false, error: "Página no encontrada." })
    }
})

//post new
router.post("/new", async (req, res) => {
    try {
        const { id, content } = req.body
        if (!id || !content) return res.status(400).json({ success: false, message: "ID y contenido son requeridos." })
        const result = await myWeb.new(id, content)
        res.json({ success: true, message: "Página creada con éxito.", id: id })
    } catch (error) {
        console.error("Error creando web: ", error)
        res.status(500).json({ success: false, error: error.message })
    }
})
// delete
router.delete("/delete/:id", async (req, res) => {
    const id = req.params.id
    try {
        await myWeb.delete(id)
        res.json({ success: true, message: "Página eliminada con éxito.", id: id })
    } catch (error) {
        console.error("Error eliminando web: ", error)
        res.status(500).json({ success: false, error: error.message })
    }
})
//put edit
router.put("/edit/:id", async (req, res) => {
    const id = req.params.id
    const { content } = req.body
    try {
        if (content === undefined) return res.status(400).json({ success: false, message: "El contenido es requerido." })
        await myWeb.edit(id, content)
        res.json({ success: true, message: "Página editada con éxito.", id: id })
    } catch (error) {
        console.error("Error editando web: ", error)
        res.status(500).json({ success: false, error: error.message })
    }
})

module.exports = router