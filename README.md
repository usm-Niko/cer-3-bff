# SansanSalud BFF

Servicio NestJS y TypeScript para listar atenciones médicas y consultar una atención por ID. Axios consulta la API hospitalaria simulada y el BFF entrega los datos que necesita el portal del paciente.

## Ejecutar localmente

1. Abre Mockoon. En **File → Open local environment**, selecciona `sansansalud-mockoon.json` y presiona **Start server**. El mock escucha en el puerto `3001`.
2. En una terminal, desde la raíz del proyecto y con Node.js 20 o superior, ejecuta:

   ```bash
   npm install
   npm start
   ```

El BFF escucha en `http://localhost:3000` con CORS habilitado. La API central se consulta en `http://localhost:3001/api`. Puedes usar `npm run build` para compilar el proyecto.

## Rutas

| Operación | Mockoon (puerto 3001) | BFF (puerto 3000) |
| --- | --- | --- |
| Listar atenciones | `GET /api/atenciones` | `GET /atenciones` |
| Consultar por ID | `GET /api/atenciones/:id` | `GET /atenciones/:id` |

Prueba estas direcciones en el navegador o en un cliente REST.

| URL | Resultado esperado |
| --- | --- |
| `http://localhost:3000/atenciones` | 200 y las tres atenciones de ejemplo |
| `http://localhost:3000/atenciones/AT-101` | 200 y el detalle con un copago de 9000 CLP |
| `http://localhost:3000/atenciones/AT-999` | 404 y un mensaje de atención no encontrada |
| `http://localhost:3000/atenciones` con Mockoon detenido | 500 y un mensaje de error controlado |

El copago es el 20 % para FONASA, el 30 % para ISAPRE y el 100 % para PARTICULAR. El mapper abrevia los nombres, convierte la especialidad a minúsculas y construye una respuesta de ocho campos. Los datos internos y el valor total de la consulta quedan en el modelo de la API central.

## Estructura

- `src/dto/` define los modelos de la API central y del BFF.
- `src/atenciones/` contiene el controlador REST y el servicio que consulta a Mockoon y traduce sus errores HTTP.
- `src/utils/atenciones-mapper.ts` transforma cada atención antes de devolverla al cliente.
- `swagger.yaml` contiene el contrato de la API central. El entorno `sansansalud-mockoon.json` se generó a partir de este archivo y usa una regla por ID para cada ejemplo, con una respuesta 404 por defecto.
