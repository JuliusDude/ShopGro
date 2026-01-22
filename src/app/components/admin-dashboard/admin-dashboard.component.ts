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
          <input type="text" placeholder="Product Name" [(ngModel)]="newProduct.name">
          <input type="number" placeholder="Price" [(ngModel)]="newProduct.price">
          <input type="number" placeholder="Stock" [(ngModel)]="newProduct.stock">
        </div>
        <div class="form-row">
           <select [(ngModel)]="newProduct.categoryId">
            <option [ngValue]="0" disabled>Select Category</option>
            <option *ngFor="let cat of categories" [ngValue]="cat.id">{{ cat.name }}</option>
          </select>
          <input type="text" placeholder="Image URL" [(ngModel)]="newProduct.imageUrl">
        </div>
        <textarea placeholder="Description" [(ngModel)]="newProduct.description"></textarea>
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
    .admin-container { padding: 20px; max-width: 1000px; margin: 0 auto; }
    .add-product-section { background: #f0f0f0; padding: 20px; border-radius: 8px; margin-bottom: 40px; }
    .form-row { display: flex; gap: 10px; margin-bottom: 10px; }
    input, select, textarea { padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
    input, select { flex: 1; }
    textarea { width: 100%; height: 60px; margin-bottom: 10px; display: block; box-sizing: border-box;}
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
    th { background-color: #f8f9fa; }
    button { background: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; border-radius: 4px; }
    button:disabled { background: #ccc; }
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
    imageUrl: 'https://placehold.co/100',
    stock: 0
  };

  constructor(private groceryService: GroceryService) {}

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
      imageUrl: 'https://placehold.co/100',
      stock: 0
    };
  }

  isValidProduct(): boolean {
    return this.newProduct.name.length > 0 && this.newProduct.price > 0 && this.newProduct.categoryId > 0;
  }
}
