import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Product, getProductImage } from '../../../lib/data';

@Component({
  selector: 'page-menu',
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class MenuPage {
  private http = inject(HttpClient);

  readonly categories = ['Todas', 'Entradas', 'Platos fuertes', 'Postres', 'Bebidas', 'Combos'];
  readonly selectedCategory = signal('Todas');
  readonly products = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly getProductImage = getProductImage;

  readonly filteredProducts = () => {
    const cat = this.selectedCategory();
    if (cat === 'Todas') return this.products();
    return this.products().filter((p) => p.category === cat);
  };

  constructor() {
    this.http.get<Product[]>('/api/products').subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
      },
    });
  }

  filterByCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
