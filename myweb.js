const fs = require("fs").promises
const path = require("path")

const myWeb = {
    webFilePath: path.resolve("./webs.json"),
    webDir: path.resolve("./web/"),

    // read
    _read: async function () {
        try {
            const data = await fs.readFile(this.webFilePath, "utf8");
            const parsedData = JSON.parse(data)
            return Array.isArray(parsedData.webs) ? parsedData.webs : []
        } catch (error) {
            console.error("Error al leer webs.json");
            return []
        }
    },
    // write
    _write: async function (webs) {
        const data = { webs }
        await fs.writeFile(this.webFilePath, JSON.stringify(data, null, 2), "utf8")
    },
    // find
    _find: async function (id) {
        if (!id) throw new Error("El ID es obligatorio.")
        if (!/^[a-zA-Z0-9_-]+/.test(id)) throw new Error("El ID sólo puede contener letras, números y guiones.")
        const webs = await this._read();
        return webs.find(w => w.id === id)
    },
    init: async function () {
        try {
            await fs.access(this.webDir)
        } catch (error) {
            await fs.mkdir(this.webDir, { recursive: true })
        }
        try {
            await fs.access(this.webFilePath)
        } catch (error) {
            await this._write([{
                "id": "main",
                "file": "web/main.html"
            }
            ])
            const filePath = path.join(this.webDir, "main.html")
            await fs.writeFile(filePath, `<!DOCTYPE html>
                                            <html>
                                            <head>
                                                <title>Inicio</title>
                                            </head>
                                            <body>
                                                <h1>Bienvenidos</h1>
                                                <p>Esta es la página principal</p>
                                            </body>
                                            </html>`)
        }
    },
    // list -> devuelve la lista de webs ->
    list: async function () {
        try {
            return await this._read()
        } catch (error) {
            console.error("Error al listar webs.")
            return [];
        }
    },
    // get (id)
    get: async function (id) {
        try {
            return await this._find(id)
        } catch (error) {
            console.error(`Error al traer web con id ${id} :`, error)
            return null;
        }
    },
    getContent: async function (id) {
        const page = await this._find(id)
        if (!page) throw new Error(`La web con id ${id} no existe.`)
        try {
            const filePath = path.isAbsolute(page.file) ? page.file : path.resolve(page.file)
            content = await fs.readFile(filePath, "utf8")
            return content
        } catch (error) {
            throw new Error(`Error al obtener el contenido de la web ${id}`)
        }
    },
    // new (id, fichero)crea un nuevo fichero
    new: async function (id, content) {
        try {
            const existing = await this._find(id)
            if (existing) throw new Error(`La web con ID ${id} ya existe.`)
            const fileName = `${id}.html`
            const filePath = path.join(this.webDir, fileName);
            await fs.writeFile(filePath, content || "", "utf8")

            const pages = await this._read();
            pages.push({ id: id, file: `web/${fileName}` })
            await this._write(pages);
            console.log("La web se creó con éxito.")
            return { success: true, id: id }
        } catch (error) {
            throw new Error(`Error al crear la web ${id}`)
        }
    },
    // delete(id) borra la web
    delete: async function (id) {
        if (id === "main" || id === "admin") throw new Error("No se puede eliminar.")
        try {
            const page = await this._find(id)
            if (!page) throw new Error(`La web con id ${id} no existe.`)
            const filePath = path.isAbsolute(page.file) ? page.file : path.resolve(page.file)
            await fs.unlink(filePath)
            const pages = await this._read()
            const filteredPages = pages.filter(p => p.id !== id)
            await this._write(filteredPages)
            console.log("La web se eliminó con éxito.")
            return { success: true, id: id }
        } catch (error) {
            throw new Error(`Error al eliminar la web ${id}`)
        }
    },
    // edit(id, texto) guarda el texto html en texto en el fichero. 
    edit: async function (id, content) {
        if (id === "main" || id === "admin") throw new Error("No se puede acceder.")
        try {
            const page = await this._find(id)
            if (!page) throw new Error(`La web con id ${id} no existe.`)
            const filePath = path.isAbsolute(page.file) ? page.file : path.resolve(page.file)
            await fs.writeFile(filePath, content || "", "utf8")
            console.log("Web editada con éxito");
            return { success: true, id: id }
        } catch (error) {
            throw new Error(`Error al editar la web ${id}`)
        }
    }
}

module.exports = myWeb;