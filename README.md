<******* Objetivo *******>

Construir un sistema en Node.js con Express y Handlebars (hbs) que permita administrar pÃ¡ginas web en HTML.
El sistema debe permitir crear, editar y eliminar pÃ¡ginas desde un panel de administraciÃ³n, y servir esas pÃ¡ginas dinÃ¡micamente al usuario final.

Ejemplo de URLs esperadas:

mypaginaweb.com/ â†’ PÃ¡gina principal (main).

//dinámicas
mypaginaweb.com/empresa â†’ Ruta personalizada.
mypaginaweb.com/servicios â†’ Ruta personalizada.

mypaginaweb.com/admin â†’ Entorno de administraciÃ³n.



<******* Requisitos funcionales *******>

PÃ¡gina principal (/): Siempre existe una pÃ¡gina main por defecto.

Debe renderizarse usando Handlebars (hbs).

Rutas dinÃ¡micas (/[ruta]): Cada ruta corresponde a una pÃ¡gina creada desde el entorno de administraciÃ³n.

 
 
Tiene que tener una parte de administracion mypaginaweb.com/admin en la que NO hace falta tener una gestion de usuario, pero se tiene que poder administrar las webs que quiero mostrar.  
En el entorno admin, se tiene que poder crear una nueva ruta por ejemplo nosotros que corresponderÃ¡ a mypaginaweb.com/nosotros y alli editar el codigo html de esta ruta con un simple recuadro html. 
por defecto siempre habra un elemento main que corresponderÃ¡ a la main page. 
Tambien tiene que permitir ver todas las rutas que ya existen y borrar o editar cualquiera de ellas.  
El visor de edicion puede ser un campo de texto sin mÃ¡s en donde insertar el codigo html. 


<******* NODE JS.  *******> 
COMPONENTES: 
En el lado del servidor con expresss i hbs el navegador principal con los enrutadores siguientes: 
/ la web principal. 
/admin entorno para poder editar 
/[web] todos los enrutadores de las succesivas webs que se hayan creado. 

poder ver la pÃ¡gina web principal y todas las rutas 

ENTORNO ADMIN. 
En el lado del servidor un componente que pueda en node.js que se pueda consumir con require("./myweb.js") que se encaraga de administrar todas las rutas que tiene la web. 
Es el encargado de crear recuperar y guardar los ficheros y el listado de webs que existen. 
Guarda  en simple fichero json las distintas rutas, el fichero json se puede llamar webs.json y tiene esta estructura. 
{"webs":[
{"ruta":"quinsomos","file":"web\quiensomos.html"}
{"ruta":"servicios","file":"web\servicios.html"}
]
}
En los ficheros quiensomos.html estÃ¡ el contenido que se ha escrito en el recuadro textarea 


Este componente en node.js tiene que tener las funciones 
list -> devuelve la lista de webs -> 
new (id, fichero)crea un nuevo fichero 
delete(id) borra la web 
edit(id, texto) guarda el texto html en texto en el fichero. 

<******* REST API  *******>
Crea una rest API. un router para poder consumir el anterior componente y todas sus funcionalidades por ejemplo /api/new que llame al require("./myweb.js") y invoque la funcion new. 


<******* COMPONENTE JAVASCRIPT   *******>
En el lado de javascript crea un componente javascript que tenga las mismas funcionalidades que el componente en node.js y que via rest API consuma el la api creada. 
el consumo seria. 
var myswebs = new mycomponenteweb()
myswebs.new({ruta:"nosotros",texto:`somo una empresa de creacion blablalb..... ` } )
Esta funciÃ³n new llama a la rest API mypaginaweb.com/api/new para crear una nueva entrada web. 


<******* UI JAVASCRIPT   *******>
En el lado de javascript en la parte de /admin crea una UI para poder administrar la web y usar el componente en javascript que acabas de crear. 
Ejemplo: 
var myswebs = new mycomponenteweb()
myswebs.list(function(data){
	// aqui en data tienes el listado de todas las webs, pues pintalo con una tabla que se pueda borrar / editar 
	
})



<******* DOCUMENTACION.  *******>
Tanto para el componente en Node.js como el javascript usa object literal module 
Puedes ver este video: 
https://www.youtube.com/watch?v=m-NYyst_tiY&list=PL0_jOyazDnFxuDsvgRl9Y_BCi27hgDODp

<******* ELABORACION DE PRUEBA TÃ‰CNICA  *******>
Puedes usar el editor de texto y las herramientas de programaciÃ³n que te resulten mÃ¡s cÃ³modas.
La sesiÃ³n debe grabarse desde el inicio para que podamos analizar el tiempo total invertido y la manera en que desarrollas la prueba.
A ser posible, cuando desarrolles cada uno de los mÃ³dulos grava un video independiente. Asi podremos analizar mÃ³dulo a mÃ³dulo. 
Y si quieres al final en el video de test haz un resumen de todo el proyecto. 
