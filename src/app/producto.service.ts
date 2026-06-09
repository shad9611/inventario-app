import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../app/config/environment';
import { API_ENPOINTS } from '../shared/url';
import { Producto } from './producto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private readonly httpClient = inject(HttpClient);

  private readonly urlBase =
    `${environment.API_URL}`;

  async getProducts(): Promise<Producto[]> {
    return firstValueFrom(
      this.httpClient.get<Producto[]>(`${this.urlBase}${API_ENPOINTS.PRODUCTOS}`)
    );
  }
}