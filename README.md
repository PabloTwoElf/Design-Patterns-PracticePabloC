Vehicle API - NestJS

Es una API REST que implementa patrones de diseño como Factory, Strategy y Repository.

Para instalar las dependencias:

npm install

Para ejecutar el servidor:

npm run dev

Los endpoints disponibles son:

GET /api/vehicles - Listar todos los vehículos
POST /api/vehicles - Agregar un vehículo pasando { "type": "Mustang" }
POST /api/vehicles/:id/start
POST /api/vehicles/:id/stop
POST /api/vehicles/:id/gas

La documentación de Swagger está en http://localhost:3000/api/docs

Características incluidas:

Año actual automático
Ford Escape con color RED
20 propiedades extensibles
Almacenamiento en memoria
Implementación del patrón Factory
CORS habilitado
