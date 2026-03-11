# Prueba Técnica — Junior Full Stack Developer
**InFact · Tiempo máximo: 4 horas**

---

## Instrucciones generales

- Crea **dos proyectos nuevos** desde cero siguiendo las indicaciones de cada parte.
- Está permitido consultar documentación oficial (Angular, Express, TypeScript, Node.js).
- No se espera que la app corra en producción; el evaluador revisará el código fuente.
- Escribe código limpio y comentado como lo harías en un día de trabajo real.
- Entrega un enlace a un repositorio de github con las respuestas a esta prueba y la siguiente estructura:

```
/
├── backend/
├── frontend/
└── respuestas.md
```

**Stack requerido**

| Capa | Tecnología |
|---|---|
| Backend | Node.js · Express · TypeScript |
| Frontend | Angular 13+ · TypeScript |
| Base de datos | No se requiere (datos en memoria, ver abajo) |

---

## Contexto del dominio

InFact es una plataforma de factoring. Una de sus entidades principales es el **Cliente** (`Customer`). Para toda la prueba, usa la siguiente definición de tipos:

```typescript
// Tipos compartidos en todo el stack

type CustomerStatus = "PENDING" | "ACCEPTED" | "REJECTED";

interface Customer {
    id: string;
    name: string;
    last_name: string;
    email: string;
    phone: string;
    status: CustomerStatus;
    created: string; // fecha ISO 8601, ej. "2024-03-15T10:00:00Z"
}
```

El backend debe usar el siguiente **set de datos en memoria** como fuente de datos:

```typescript
const CUSTOMERS: Customer[] = [
    { id: "1", name: "Laura",    last_name: "Gómez",   email: "lgomez@mail.com",   phone: "3001234567",status: "PENDING", created: "2024-01-10T08:00:00Z" },
    { id: "2", name: "Carlos",   last_name: "Ruiz",    email: "cruiz@mail.com",    phone: "3109876543",status: "ACCEPTED",created: "2024-01-12T09:30:00Z" },
    { id: "3", name: "Sofía",    last_name: "Martínez",email: "smartinez@mail.com",phone: "3205551234",status: "REJECTED",created: "2024-01-14T11:00:00Z" },
    { id: "4", name: "Andrés",   last_name: "López",   email: "alopez@mail.com",   phone: "3154449900",status: "PENDING", created: "2024-02-01T07:45:00Z" },
    { id: "5", name: "Valentina",last_name:"Torres",   email: "vtorres@mail.com",  phone: "3007778899",status: "ACCEPTED",created: "2024-02-03T10:15:00Z" },
    { id: "6", name: "Miguel",   last_name: "Herrera", email: "mherrera@mail.com", phone: "3112223344",status: "PENDING", created: "2024-02-10T14:00:00Z" },
    { id: "7", name: "Isabella", last_name: "Vargas",  email: "ivargas@mail.com",  phone: "3206667788",status: "ACCEPTED",created: "2024-02-15T16:30:00Z" },
    { id: "8", name: "Felipe",   last_name: "Castro",  email: "fcastro@mail.com",  phone: "3001112233",status: "REJECTED",created: "2024-03-01T09:00:00Z" },
    { id: "9", name: "Natalia",  last_name: "Díaz",    email: "ndiaz@mail.com",    phone: "3158889900",status: "PENDING", created: "2024-03-05T11:30:00Z" },
    { id:"10", name: "Sebastián",last_name:"Moreno",   email: "smoreno@mail.com",  phone: "3204445566",status: "ACCEPTED",created: "2024-03-10T13:00:00Z" },
];
```

---

## Parte 1 — Preguntas de conocimiento (30 min)

Responde en el archivo `respuestas.md`:

**1.1** ¿Cuál es la diferencia entre `interface` y `class` en TypeScript? Da un ejemplo concreto de cuándo usarías cada uno.

**1.2** En Angular, ¿qué diferencia hay entre un `Observable` y una `Promise`? ¿Por qué `HttpClient` devuelve `Observable` en lugar de `Promise`?

**1.3** Dado este fragmento de código Angular:

```typescript
getAll(): Observable<Customer[]> {
    return this.http.get<Customer[]>('http://localhost:3000/customers');
}
```

¿Qué ocurre si nadie llama a `.subscribe()` sobre el resultado de `getAll()`? Explica por qué.

**1.4** ¿Cuál es el propósito de un middleware en Express? Muestra un ejemplo mínimo (pseudocódigo está bien) de cómo encadenarías un middleware de autenticación antes del handler de un endpoint.

**1.5** Con la definición de `CustomerStatus` del contexto de dominio, ¿qué error mostraría TypeScript al compilar la siguiente línea, y por qué?

```typescript
const s: CustomerStatus = "ACTIVE";
```

---

## Parte 2 — Backend con Node.js + Express + TypeScript (1:40 h)

### Preparación del proyecto

Inicializa el proyecto así:

```bash
mkdir backend && cd backend
npm init -y
npm install express
npm install -D typescript @types/node @types/express ts-node nodemon
npx tsc --init
```

En `tsconfig.json` asegúrate de tener al menos:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true
  }
}
```

### Tarea 2.1 — Endpoint: listar todos los clientes (20 min)

Implementa:

```
GET /customers
```

- Devuelve el array completo de `CUSTOMERS`.
- Respuesta esperada:
  ```json
  { "rows": [ ...todos los clientes... ], "total": 10 }
  ```

### Tarea 2.2 — Endpoint: filtrar por estado (40 min)

Implementa:

```
GET /customers/by-status/:status
```

- `:status` acepta únicamente: `PENDING`, `ACCEPTED`, `REJECTED`.
- Si el valor no es válido, responde **HTTP 400**:
  ```json
  { "error": "Estado inválido. Use PENDING, ACCEPTED o REJECTED." }
  ```
- Si es válido, filtra `CUSTOMERS` y responde:
  ```json
  { "rows": [ ...clientes filtrados... ], "total": 4 }
  ```

### Tarea 2.3 — Paginación (40 min)

Extiende el endpoint de la tarea 2.2 para aceptar query params opcionales:

```
GET /customers/by-status/:status?page=1&limit=3
```

- Valores por defecto si no se envían: `page=1`, `limit=10`.
- El campo `total` debe reflejar el total de registros **antes** de paginar (útil para el frontend).
- La respuesta debe incluir `page` y `limit` aplicados:
  ```json
  { "rows": [...], "total": 4, "page": 1, "limit": 3 }
  ```

> **Requisito transversal:** el servidor debe correr en el puerto `3000` y tener habilitado CORS para que el frontend Angular pueda consumirlo (`npm install cors @types/cors`).

---

## Parte 3 — Frontend con Angular (1:50 h)

### Preparación del proyecto

```bash
npm install -g @angular/cli   # si no lo tienes
ng new frontend --routing=false --style=css
cd frontend
```

El frontend debe consumir el backend de la Parte 2 en `http://localhost:3000`. Si no alcanzas a terminar el backend, puedes usar datos mockeados en el servicio para no bloquear el avance del frontend.

### Tarea 3.1 — Servicio `CustomerService` (20 min)

Crea el servicio:

```bash
ng generate service services/customer
```

El servicio debe exponer exactamente estos dos métodos:

```typescript
// Llama a GET /customers
getAll(): Observable<{ rows: Customer[]; total: number }>

// Llama a GET /customers/by-status/:status
getByStatus(status: CustomerStatus): Observable<{ rows: Customer[]; total: number }>
```

Usa `HttpClient`. Recuerda importar `HttpClientModule` en `AppModule`.

### Tarea 3.2 — Componente de resumen (50 min)

Crea el componente:

```bash
ng generate component components/customer-summary
```

El componente debe:

1. Al inicializarse, llamar a `CustomerService.getAll()`.
2. Mostrar el conteo de clientes por estado. El HTML debe contener **al menos** estos tres elementos con sus respectivos `id`:
   ```html
   <span id="count-pending">4</span>
   <span id="count-accepted">4</span>
   <span id="count-rejected">2</span>
   ```
3. Mientras la petición está en curso, mostrar un elemento con `id="loading"` y el texto `Cargando...`.
4. Si la petición falla, mostrar un elemento con `id="error"` y el texto `Error al cargar los clientes.`
5. Declarar el estado del componente con tipos explícitos de TypeScript (no uses `any`).

### Tarea 3.3 — Filtro interactivo (40 min)

Agrega al mismo componente `customer-summary`:

1. Un `<select>` con las opciones: `Todos`, `Pendientes`, `Aprobados`, `Rechazados`.
2. Al cambiar la selección a un estado específico, mostrar una tabla debajo del resumen con las columnas `Nombre`, `Apellido` y `Email` de los clientes de ese estado.
3. Al seleccionar `Todos`, ocultar la tabla.
4. La tabla **no debe hacer una nueva petición HTTP**: filtra los datos ya cargados en el componente.

---

## Criterios de evaluación

| Criterio | Peso |
|---|---|
| Correctitud funcional (el código hace lo que se pide) | 40 % |
| Calidad del código (nombres claros, estructura, sin código muerto) | 25 % |
| Manejo de errores y casos borde | 20 % |
| Respuestas teóricas (claridad y precisión) | 15 % |

---

## Entrega

Sube tu código a un repositorio y comparte el enlace.

**¡Mucho éxito!**
