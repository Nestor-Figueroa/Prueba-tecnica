//Se realizan las importaciones necesarias
import express, { Request, Response } from 'express';
import cors from 'cors';
import { Customer } from './customer.interface';

//Configuracion de la API
const app = express();
const PORT = 3000;

//Para poder levantar el servidor y que en todo momento este escuchando peticiones
app.listen(PORT, () => {
    console.log(`Servidor corriendo`);
});

//Para permitir peticiones
app.use(cors());
//Para convertir las respuestas en json
app.use(express.json());

// Set de datos
const CUSTOMERS: Customer[] = [
    { id: "1", name: "Laura",    last_name: "Gómez",   email: "lgomez@mail.com",   phone: "3001234567", status: "PENDING",  created: "2024-01-10T08:00:00Z" },
    { id: "2", name: "Carlos",   last_name: "Ruiz",    email: "cruiz@mail.com",    phone: "3109876543", status: "ACCEPTED", created: "2024-01-12T09:30:00Z" },
    { id: "3", name: "Sofía",    last_name: "Martínez",email: "smartinez@mail.com",phone: "3205551234", status: "REJECTED", created: "2024-01-14T11:00:00Z" },
    { id: "4", name: "Andrés",   last_name: "López",   email: "alopez@mail.com",   phone: "3154449900", status: "PENDING",  created: "2024-02-01T07:45:00Z" },
    { id: "5", name: "Valentina",last_name: "Torres",  email: "vtorres@mail.com",  phone: "3007778899", status: "ACCEPTED", created: "2024-02-03T10:15:00Z" },
    { id: "6", name: "Miguel",   last_name: "Herrera", email: "mherrera@mail.com", phone: "3112223344", status: "PENDING",  created: "2024-02-10T14:00:00Z" },
    { id: "7", name: "Isabella", last_name: "Vargas",  email: "ivargas@mail.com",  phone: "3206667788", status: "ACCEPTED", created: "2024-02-15T16:30:00Z" },
    { id: "8", name: "Felipe",   last_name: "Castro",  email: "fcastro@mail.com",  phone: "3001112233", status: "REJECTED", created: "2024-03-01T09:00:00Z" },
    { id: "9", name: "Natalia",  last_name: "Díaz",    email: "ndiaz@mail.com",    phone: "3158889900", status: "PENDING",  created: "2024-03-05T11:30:00Z" },
    { id: "10", name: "Sebastián",last_name:"Moreno",  email: "smoreno@mail.com",  phone: "3204445566", status: "ACCEPTED", created: "2024-03-10T13:00:00Z" },
];


// --- ENDPOINTS ---

//Endpoint de la tarea 2.1
app.get('/customers', (req: Request, res: Response) => {
    try {
        //Se configura la respuesta como se solicita en la prueba
        res.json({
            rows: CUSTOMERS,
            total: CUSTOMERS.length
        });
    } catch (error) {
        // Manejo de errores
        console.error("Error en la ruta /customers:", error);
        res.status(500).json({ 
            error: "Ocurrió un error interno",
            details: error instanceof Error ? error.message : "Desconocido"
        });
    }
});

//Endpoint de la tarea 2.2 y 2.3 (soporte de paginación)
app.get('/customers/by-status/:status', (req: Request, res: Response) => {
    try {
        //Obtener el parametro status y convertirlo a mayusculas para compararlo
        const statusParam = (req.params.status as string).toUpperCase();
        
        //Validación
        const validStatuses = ['PENDING', 'ACCEPTED', 'REJECTED'];
        //Se usa el metodo includes, para hacer la comparación
        if (!validStatuses.includes(statusParam)) {
            return res.status(400).json({ 
                error: "Estado inválido. Use PENDING, ACCEPTED o REJECTED." 
            });
        }

        //Filtrado de la fuente de datos
        const filteredCustomers = CUSTOMERS.filter(c => c.status === statusParam);
        const totalRecords = filteredCustomers.length;

        //Lógica de paginacion
        //Para asegurar, se convierten los valores a numeros enteros y se asegura un maximo de filas y de paginas
        const page = Math.max(1, parseInt(req.query.page as string) || 1);
        const limit = Math.max(1, parseInt(req.query.limit as string) || 10);
        
        // Cálculo de índices para el segmentado (slice) del array
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        
        const paginatedRows = filteredCustomers.slice(startIndex, endIndex);

        //Se configura la respuesta como se solicita en la prueba
        res.status(200).json({
            rows: paginatedRows,
            total: totalRecords, // Total antes de paginar para que el frontend calcule páginas
            page,
            limit
        });

    } catch (error) {
        console.error("Error filtrando clientes:", error);
        res.status(500).json({ error: "Error interno al procesar el filtrado" });
    }
});


