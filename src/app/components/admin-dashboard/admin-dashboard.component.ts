import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroceryService } from '../../services/grocery.service';
import { Product, Category } from '../../models/models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboardComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];

  newProduct: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    categoryId: 0,
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=300&fit=crop',
    stock: 0
  };

  constructor(private groceryService: GroceryService) { }

  ngOnInit(): void {
    this.refreshData();
  }

  refreshData() {
    this.products = this.groceryService.getProducts();
    this.categories = this.groceryService.getCategories();
  }

  updateStock(id: number, newStock: number) {
    this.groceryService.updateStock(id, newStock);
  }

  addProduct() {
    this.groceryService.addProduct({ ...this.newProduct });
    this.resetForm();
    this.refreshData();
  }

  resetForm() {
    this.newProduct = {
      id: 0,
      name: '',
      description: '',
      price: 0,
      categoryId: 0,
      imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=300&fit=crop',
      stock: 0
    };
  }

  isValidProduct(): boolean {
    return this.newProduct.name.length > 0 && this.newProduct.price > 0 && this.newProduct.categoryId > 0;
  }
}
