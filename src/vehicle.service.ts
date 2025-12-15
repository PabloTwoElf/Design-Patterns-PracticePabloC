import { Injectable, NotFoundException } from '@nestjs/common';
import { VehicleFactory } from './factories/vehicle.factory';
import { VehicleStorage } from './storage/vehicle.storage';
import { Vehicle } from './domain/vehicle.interface';

/**
 * SERVICIO DE VEHÍCULOS
 * Maneja toda la lógica de negocio de vehículos.
 * Coordina la creación (Factory) y el almacenamiento (Storage).
 */
@Injectable()
export class VehicleService {
  /**
   * INYECCIÓN DE DEPENDENCIAS
   * Recibe Factory y Storage automáticamente (no usa 'new')
   */
  constructor(
    private factory: VehicleFactory,
    private storage: VehicleStorage
  ) {}

  /**
   * Crea un vehículo y lo guarda
   */
  addVehicle(type: string): Vehicle {
    const vehicle = this.factory.create(type);
    this.storage.add(vehicle);
    return vehicle;
  }

  /**
   * Enciende el motor del vehículo
   */
  startEngine(id: string): void {
    const vehicle = this.findVehicle(id);
    vehicle.startEngine();
  }

  /**
   * Apaga el motor del vehículo
   */
  stopEngine(id: string): void {
    const vehicle = this.findVehicle(id);
    vehicle.stopEngine();
  }

  /**
   * Llena el tanque de gasolina (10 galones)
   */
  addGas(id: string): void {
    const vehicle = this.findVehicle(id);
    vehicle.addGas();
  }

  /**
   * Obtiene todos los vehículos
   */
  getAllVehicles(): Vehicle[] {
    return this.storage.getAll();
  }

  /**
   * Busca un vehículo por ID
   */
  private findVehicle(id: string): Vehicle {
    const vehicle = this.storage.findById(id);
    if (!vehicle) throw new NotFoundException(`Vehicle ${id} not found`);
    return vehicle;
  }
}
