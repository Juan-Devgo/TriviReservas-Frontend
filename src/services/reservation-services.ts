import { Injectable } from '@angular/core';
import { ReservationsFiltersDTO } from '../app/models/reservations-filters-dto';

@Injectable({
  providedIn: 'root',
})
export class LodgingsService {
  constructor() {}

  public getAll(lodgingUUID: string) {
    this.getAllReservations(lodgingUUID);
  }

  public getFiltered(lodgingUUID: string, filters: ReservationsFiltersDTO) {
    this.getFilteredReservations(lodgingUUID, filters);
  }

  private getFilteredReservations(lodgingUUID: string, filters: ReservationsFiltersDTO) {
    throw new Error('Method not implemented.');
  }

  private getAllReservations(lodgingUUID: string) {
    throw new Error('Method not implemented.');
  }
}
