import { Controller, Get, Res, Query, Redirect } from '@nestjs/common';
import { Response } from 'express';
import { VehicleService } from './vehicle.service';

/**
 * HOME CONTROLLER
 * Responsable ÚNICAMENTE de manejar peticiones HTTP y renderizar UI (SRP).
 * 
 * PROBLEMA RESUELTO:
 * El controlador original violaba SRP al contener lógica de negocio directa.
 * Ahora solo delega operaciones al VehicleService y maneja respuestas HTTP.
 */
@Controller()
export class HomeController {
  /**
   * DEPENDENCY INJECTION
   * El servicio se inyecta automáticamente por NestJS (DIP)
   */
  constructor(private readonly vehicleService: VehicleService) {}

  // ...existing code...
  @Get()
  getHome(@Res() res: Response, @Query('error') error?: string) {
    const vehicles = this.vehicleService.getAllVehicles();
    
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Home Page - Best Practices</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css">
    <style>
        body { 
            padding-top: 20px;
            background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
                        url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920') center/cover fixed;
            color: #fff;
            min-height: 100vh;
        }
        .container {
            background: gray;
            border-radius: 15px;
            padding: 30px;
            color: #333;
            opacity: 0.9;
        }
        .vehicle-actions { margin-top: 20px; }
        .vehicle-actions a { margin-right: 10px; }
        .table {
            background: white;
        }
        footer {
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 20px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <main role="main" class="pb-3">
            <div class="text-center">
                <h1 class="display-4">Welcome</h1>
                <p>Learn about <a href="https://docs.microsoft.com/aspnet/core">building Web apps with ASP.NET Core</a>.</p>
                ${error ? `<div class="alert alert-danger">${error}</div>` : ''}
                
                <table class="table">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Tipo</th>
                            <th>Marca</th>
                            <th>Modelo</th>
                            <th>Color</th>
                            <th>Gallons</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${vehicles.map(vehicle => `
                            <tr>
                                <td>${vehicle.id.substring(0, 8)}</td>
                                <td>${vehicle.constructor.name}</td>
                                <td>${vehicle.config.brand || 'N/A'}</td>
                                <td>${vehicle.config.model || 'N/A'}</td>
                                <td>${vehicle.config.color || 'N/A'}</td>
                                <td>${vehicle.gas.toFixed(1)}</td>
                                <td>${vehicle.isOn ? 'Encendido' : 'Apagado'}</td>
                                <td>
                                    ${vehicle.isOn 
                                        ? `<a href="/Home/StopEngine?id=${vehicle.id}">Stop Engine</a>` 
                                        : `<a href="/Home/StartEngine?id=${vehicle.id}">Start Engine</a>`
                                    }
                                    <a href="/Home/AddGas?id=${vehicle.id}">LLenar tanque</a>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <div class="vehicle-actions">
                    <a href="/Home/AddMustang" class="btn btn-primary">Add Mustang</a>
                    <a href="/Home/AddExplorer" class="btn btn-success">Add Explorer</a>
                    <a href="/Home/AddEscape" class="btn btn-danger">Add Escape (Red)</a>
                </div>
            </div>
        </main>
    </div>

    <footer class="border-top footer text-muted">
        <div class="container">
            &copy; 2025 - Best Practices
        </div>
    </footer>
</body>
</html>
    `);
  }


  @Get('Home/AddMustang')
  @Redirect('/')
  addMustang() {
    try {
      this.vehicleService.addVehicle('Mustang');
    } catch (error) {
      return { url: `/?error=${error.message}` };
    }
  }

  @Get('Home/AddExplorer')
  @Redirect('/')
  addExplorer() {
    try {
      this.vehicleService.addVehicle('Explorer');
    } catch (error) {
      return { url: `/?error=${error.message}` };
    }
  }

  @Get('Home/AddEscape')
  @Redirect('/')
  addEscape() {
    try {
      this.vehicleService.addVehicle('Escape');
    } catch (error) {
      return { url: `/?error=${error.message}` };
    }
  }

  @Get('Home/StartEngine')
  @Redirect('/')
  startEngine(@Query('id') id: string) {
    try {
      this.vehicleService.startEngine(id);
    } catch (error) {
      return { url: `/?error=${error.message}` };
    }
  }

  @Get('Home/StopEngine')
  @Redirect('/')
  stopEngine(@Query('id') id: string) {
    try {
      this.vehicleService.stopEngine(id);
    } catch (error) {
      return { url: `/?error=${error.message}` };
    }
  }

  @Get('Home/AddGas')
  @Redirect('/')
  addGas(@Query('id') id: string) {
    try {
      this.vehicleService.addGas(id);
    } catch (error) {
      return { url: `/?error=${error.message}` };
    }
  }
}
