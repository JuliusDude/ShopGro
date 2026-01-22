import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroceryService } from '../../services/grocery.service';
import { Product, Category } from '../../models/models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-container">
      <h2>Admin Dashboard</h2>
      
      <div class="add-product-section">
        <h3>Add New Product</h3>
        <div class="form-row">
          <div class="form-field">
            <label>Name:</label>
            <input type="text" placeholder="Product Name" [(ngModel)]="newProduct.name">
          </div>
          <div class="form-field">
            <label>Price:</label>
            <input type="text" placeholder="Price" [(ngModel)]="newProduct.price">
          </div>
          <div class="form-field">
            <label>Stock:</label>
            <input type="number" placeholder="Stock" [(ngModel)]="newProduct.stock">
          </div>
        </div>
        <div class="form-row">
          <div class="form-field">
            <label>Category:</label>
            <select [(ngModel)]="newProduct.categoryId">
              <option [ngValue]="0" disabled>Select Category</option>
              <option *ngFor="let cat of categories" [ngValue]="cat.id">{{ cat.name }}</option>
            </select>
          </div>
          <div class="form-field">
            <label>Image URL:</label>
            <input type="text" placeholder="Image URL" [(ngModel)]="newProduct.imageUrl">
          </div>
        </div>
        <div class="form-field">
          <label>Description:</label>
          <textarea placeholder="Description" [(ngModel)]="newProduct.description"></textarea>
        </div>
        <button (click)="addProduct()" [disabled]="!isValidProduct()">Add Product</button>
      </div>

      <div class="inventory-section">
        <h3>Inventory Management</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Current Stock</th>
              <th>Stock Update</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of products">
              <td>{{ product.id }}</td>
              <td>{{ product.name }}</td>
              <td>{{ product.stock }}</td>
              <td>
                <input type="number" [ngModel]="product.stock" (ngModelChange)="updateStock(product.id, $event)" min="0">
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .admin-container { padding: 20px; max-width: 1000px; margin: 0 auto; background-color: var(--background); min-height: calc(100vh - 60px); }
    .add-product-section { background: white; padding: 20px; border-radius: 8px; margin-bottom: 40px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .add-product-section h3 { color: var(--text); margin-bottom: 20px; }
    .form-row { display: flex; gap: 10px; margin-bottom: 10px; }
    .form-field { flex: 1; display: flex; flex-direction: column; }
    .form-field label { font-weight: bold; margin-bottom: 5px; font-size: 0.9em; color: var(--text); }
    input, select, textarea { padding: 8px; border: 1px solid var(--border); border-radius: 6px; transition: border-color 0.2s; }
    input:focus, select:focus, textarea:focus { outline: none; border-color: var(--primary); }
    input, select { width: 100%; }
    textarea { width: 100%; height: 60px; margin-bottom: 10px; display: block; box-sizing: border-box;}
    .inventory-section { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .inventory-section h3 { color: var(--text); margin-bottom: 20px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid var(--border); padding: 12px; text-align: left; }
    th { background-color: var(--background-alt); font-weight: 600; color: var(--text); }
    td { color: var(--text); }
    button { background: var(--primary); color: white; padding: 10px 20px; border: none; cursor: pointer; border-radius: 6px; font-weight: 600; transition: background-color 0.2s; }
    button:hover { background: var(--primary-hover); }
    button:disabled { background: var(--border); color: var(--text-light); cursor: not-allowed; }
  `]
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
