import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ResponseDTO } from '../app/models/response-dto';
import { Observable } from 'rxjs';
import { Register } from '../app/register/register';
import { UpdateUserDTO } from '../app/models/updateuser-dto';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  private usersURL = 'http://localhost:8080/api/users';

  public create(registerDTO: Register): Observable<ResponseDTO> {
    return this.http.post<ResponseDTO>(this.usersURL, registerDTO);
  }

  public edit(updateDTO: UpdateUserDTO): Observable<ResponseDTO> {
    return this.http.put<ResponseDTO>(this.usersURL, updateDTO);
  }

  public delete(id: string): Observable<ResponseDTO> {
    return this.http.delete<ResponseDTO>(`${this.usersURL}/${id}`);
  }

  public get(id: string): Observable<ResponseDTO> {
    return this.http.get<ResponseDTO>(`${this.usersURL}/${id}`);
  }

  // Permite obtener los alojamientos de un usuario paginados
  public getPlaces(id: string, page: number): Observable<ResponseDTO> {
    return this.http.get<ResponseDTO>(`${this.usersURL}/${id}/places`, { params: { page } }); // Si el backend usa @RequestParam para paginación se debe enviar así
  }
}
