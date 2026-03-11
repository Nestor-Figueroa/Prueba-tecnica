import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { Customer } from '../models/customer.interface';

export type CustomerStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = 'http://localhost:3000/customers';

  constructor(private http: HttpClient) {}

  getAll(): Observable<{ rows: Customer[]; total: number }> {
    return this.http.get<{ rows: Customer[]; total: number }>(this.apiUrl).pipe(
      catchError(this.handleError) 
    );
  }

  getByStatus(status: CustomerStatus): Observable<{ rows: Customer[]; total: number }> {
    const url = `${this.apiUrl}/by-status/${status}`;
    return this.http.get<{ rows: Customer[]; total: number }>(url)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any) {
      console.error('Error en la petición:', error);
      return throwError(() => new Error('Error al conectar con el servidor.'));
    }
}