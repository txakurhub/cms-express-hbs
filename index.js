const express = require("express")
const path = require("path")
const hbs = require("hbs")
const myWeb = require("./myweb")
const apiRoutes = require("./api/routes")

const app = express();
const PORT = 3000;

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")))

//  main
app.get("/", async (req, res) => {
    try {
        const content = await myWeb.getContent("main")
        res.render("page", { title: "Inicio", content: content })
    } catch (error) {
        res.status(500).send("Error al cargar la página principal.")
    }
})
// admin
app.get("/admin", async (req, res) => {
    res.render("admin", { title: "Panel Admin" })
})

// API ROUTES
app.use("/api", apiRoutes)

// dinámica
app.get("/:id", async (req, res) => {
    const id = req.params.id
    // if (id === "favicon.ico") res.status(200)
    try {
        if (!/^[a-zA-Z0-9_-]+/.test(id)) res.status(400).send("El ID sólo puede contener letras, números y guiones.")
        const page = await myWeb.get(id);
        if (!page) res.render(404).render("404", { title: "Página no encontrada", message: `La página con id ${id} no existe` })
        const content = await myWeb.getContent(id)
        res.render("page", { title: id, content: content })
    } catch (error) {
        console.error(`Error obteniendo ${id}: `, error)
        res.status(500).send("Error obteniendo la página.")
    }


})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en localhost:${PORT}`)
})