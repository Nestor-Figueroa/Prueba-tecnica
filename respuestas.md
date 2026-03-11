## Parte 1 — Preguntas de conocimiento

**1.1 ¿Cuál es la diferencia entre `interface` y `class` en TypeScript? Da un ejemplo concreto de cuándo usarías cada uno.**

* **Interface:** Las interfaces sirven para definir la estructura de un objeto de datos como por ejemplo una API.
    * *Ejemplo:* Por ejemplo en esta prueba se utilizo la interfaz Customer, para definir la estrcutura del objeto CUSTOMERS.
* **Class:** Es un plano real para construir objetos. A diferencia de la interface, la clase sí existe en JavaScript y puede tener métodos y valores iniciales.
    * *Ejemplo:* Cuando se necesita crear algo que haga cosas, como un Servicio de autenticación que tenga la lógica para iniciar sesión`.

**1.2 En Angular, ¿qué diferencia hay entre un `Observable` y una `Promise`? ¿Por qué `HttpClient` devuelve `Observable` en lugar de `Promise`?**

* **Diferencias:**
    * Una **Promise** En una promesa se hace la petición, se espera y se recibe una sola respuesta (bien o un error), allí termina todo.
    * Un **Observable** Un observable ppuede emitir múltiples valores a lo largo del tiempo y no se ejecuta hasta que alguien se suscribe.
* **Por qué HttpClient usa Observables:** Porque ofrecen mayor flexibilidad y permiten cancelar peticiones si el componente se destruye antes de que llegue la respuesta, por lo cual facilitan el reintento de peticiones fallidas.



**1.3 ¿Qué ocurre si nadie llama a `.subscribe()` sobre el resultado de `getAll()`? Explica por qué.**

**No ocurre nada; la petición HTTP nunca se realiza.** Esto se debe a que los Observables de Angular son "fríos" (Cold Observables). Un Observable frío no comienza a producir datos o a ejecutar su lógica interna hasta que existe al menos un suscripcion activa.

**1.4 ¿Cuál es el propósito de un middleware en Express? Muestra un ejemplo mínimo de cómo encadenarías un middleware de autenticación antes del handler de un endpoint.**

El propósito de un middleware es interceptar la solicitud (`req`) y la respuesta (`res`) antes de que lleguen al controlador final. Se usa para tareas transversales como validación, logging, parseo de datos o autenticación.

```javascript
// Middleware de ejemplo
const revisarPermiso = (req, res, next) => {
  if (req.headers.token) {
    next(); // "Todo bien, puedes pasar"
  } else {
    res.status(401).send('No tienes permiso'); // "Aquí no entras"
  }
};

// Usando el filtro en la endpoint
app.get('/clientes', revisarPermiso, (req, res) => {
  res.send('Aquí están los clientes');
});