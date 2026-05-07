import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { products, getProductImage } from '../../../lib/data';
import { images } from '../../../lib/config/images';

@Component({
  selector: 'page-home',
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomePage {
  readonly featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  readonly getProductImage = getProductImage;

  readonly features = [
    { icon: '🌿', title: '100% Fresco', description: 'Ingredientes frescos y orgánicos seleccionados diariamente' },
    { icon: '⏱️', title: 'Entrega Rápida', description: 'Delivery en 45 minutos o menos garantizado' },
    { icon: '🏆', title: 'Chef Profesional', description: 'Preparado por chefs con experiencia internacional' },
    { icon: '📦', title: 'Delivery Seguro', description: 'Empaque especial que mantiene la temperatura perfecta' },
  ];

  readonly heroBg = images.hero.background;
  readonly aboutImg = images.about.chef;
  readonly galleryImg = [
    { url: images.gallery.chefKitchen, alt: 'Chef en cocina' },
    { url: images.gallery.gourmetDish, alt: 'Platillo gourmet' },
    { url: images.gallery.plating, alt: 'Presentación de plato' },
    { url: images.gallery.restaurant, alt: 'Ambiente restaurante' },
    { url: images.gallery.healthyFood, alt: 'Comida saludable' },
    { url: images.gallery.decoration, alt: 'Decoración de plato' },
  ];
}
