import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroceryService } from '../../services/grocery.service';
import { Product, Category } from '../../models/models';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: Category[] = [];

  selectedCategory: number | null = null;
  maxPriceFilter: number = 100;

  constructor(private groceryService: GroceryService) { }

  ngOnInit(): void {
    this.products = this.groceryService.getProducts();
    this.categories = this.groceryService.getCategories();
    this.applyFilters();
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(p => {
      const matchCategory = this.selectedCategory ? p.categoryId === this.selectedCategory : true;
      const matchPrice = p.price <= this.maxPriceFilter;
      return matchCategory && matchPrice;
    });
  }

  addToCart(product: Product) {
    this.groceryService.addToCart(product);
    alert(`${product.name} added to cart!`);
  }
}
