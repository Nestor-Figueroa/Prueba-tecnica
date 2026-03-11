import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para @if y @for
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer.interface';

@Component({
  selector: 'app-customer-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-summary.component.html',
  styleUrl: './customer-summary.component.css'
})
export class CustomerSummaryComponent implements OnInit {
  allCustomers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  
  isLoading: boolean = true;
  hasError: boolean = false;
  selectedStatus: string = 'ALL';

  // Conteos
  countPending: number = 0;
  countAccepted: number = 0;
  countRejected: number = 0;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadData();
  }

errorMessage: string = '';

  loadData(): void {
    this.isLoading = true;
    this.hasError = false; 
    //Uso del servicio creado para consumir la endpoint
    this.customerService.getAll().subscribe({
      next: (data) => {
        this.allCustomers = data.rows;
        this.calculateCounts();
        this.isLoading = false;
      },
      error: (err) => {
        this.hasError = true;
        this.isLoading = false;
        this.errorMessage = 'Error al cargar los clientes.';
        console.error('Detalle del error:', err);
      }
    });
  }
  
  //Metodo para calcular los valores del resumen
  calculateCounts(): void {
    this.countPending = this.allCustomers.filter(c => c.status === 'PENDING').length;
    this.countAccepted = this.allCustomers.filter(c => c.status === 'ACCEPTED').length;
    this.countRejected = this.allCustomers.filter(c => c.status === 'REJECTED').length;
  }

  //Metodo para el manejo del selector
  onStatusChange(event: Event): void {
    const valueSelector = (event.target as HTMLSelectElement).value;
    this.selectedStatus = valueSelector;
    
    if (valueSelector === 'ALL') {
      this.filteredCustomers = [];
    } else {
      // Tarea 3.3.4: Filtro en memoria (sin realizar nueva petición HTTP)
      this.filteredCustomers = this.allCustomers.filter(c => c.status === valueSelector);
    }
  }
}