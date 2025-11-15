import { Injectable } from '@angular/core';
import { LodgingDTO } from '../app/models/lodging-dto';
import { LodgingsFiltersDTO } from '../app/models/lodgings-filters-dto';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Register } from '../app/register/register';
import { Observable } from 'rxjs/internal/Observable';
import { ResponseDTO } from '../app/models/response-dto';
import { UpdateUserDTO } from '../app/models/updateuser-dto';

@Injectable({
  providedIn: 'root',
})
export class LodgingsService {
  lodgings: LodgingDTO[];
  private placesURL = "http://localhost:8080/api/places";

  constructor(private http: HttpClient) {
    this.lodgings = this.getAllLodgings();
  }
  
  public getFiltered(filters: LodgingsFiltersDTO) {
    return this.getFilteredLodgings(filters);
  }
  
  public getAll(
    page: number, 
    filters?: { 
      city?: string;
      // Agregar más filtros si es necesario
    }
  ): Observable<ResponseDTO> {

    // Se utiliza HttpParams para enviar los parámetros como @RequestParam. Dado que page es obligatorio, se inicializa con ese valor.
    let params = new HttpParams().set('page', page.toString());

    // Si se envían filtros, se agregan a los parámetros
    if (filters) {
      if (filters.city) params = params.set('city', filters.city);
      // Agregar más filtros si es necesario
    }

    return this.http.get<ResponseDTO>(this.placesURL, { params });
  }
  
  public save(registerDTO: Register): Observable<ResponseDTO> {
    return this.http.post<ResponseDTO>(this.placesURL, registerDTO);
  }
  
  public get(uuid: string): Observable<ResponseDTO> {
    return this.http.get<ResponseDTO>(`${this.placesURL}/${uuid}`);
  }
  
  public delete(uuid: string): Observable<ResponseDTO> {
    return this.http.delete<ResponseDTO>(`${this.placesURL}/${uuid}`);
  }
  
  public update(uuid: string, updateUserDTO: UpdateUserDTO): Observable<ResponseDTO> {
    return this.http.put<ResponseDTO>(`${this.placesURL}/${uuid}`, updateUserDTO);
  }
  
  private getAllLodgings(): LodgingDTO[] {
    throw new Error('Method not implemented.');
  }

  private getFilteredLodgings(filters: LodgingsFiltersDTO) {
    throw new Error('Method not implemented.');
  }
}
