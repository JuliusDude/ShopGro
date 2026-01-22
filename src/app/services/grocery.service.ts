import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Category, Product, CartItem, Order, User } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class GroceryService {
  private categories: Category[] = [
    { id: 1, name: 'Fruits', description: 'Fresh fruits' },
    { id: 2, name: 'Vegetables', description: 'Fresh vegetables' },
    { id: 3, name: 'Dairy', description: 'Milk, cheese, and more' },
    { id: 4, name: 'Bakery', description: 'Bread and pastries' }
  ];

  private products: Product[] = [
    { id: 1, name: 'Apple', description: 'Red Delicious Apple', price: 1.5, categoryId: 1, imageUrl: 'https://placehold.co/100', stock: 50 },
    { id: 2, name: 'Banana', description: 'Fresh Bananas', price: 0.8, categoryId: 1, imageUrl: 'https://placehold.co/100', stock: 100 },
    { id: 3, name: 'Carrot', description: 'Organic Carrots', price: 2.0, categoryId: 2, imageUrl: 'https://placehold.co/100', stock: 80 },
    { id: 4, name: 'Milk', description: 'Whole Milk 1L', price: 3.5, categoryId: 3, imageUrl: 'https://placehold.co/100', stock: 20 },
    { id: 5, name: 'Bread', description: 'Whole Wheat Bread', price: 4.0, categoryId: 4, imageUrl: 'https://placehold.co/100', stock: 30 }
  ];

  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartItems.asObservable();

  private orders: Order[] = [];

  constructor() { }

  getProducts(): Product[] {
    return this.products;
  }

  getCategories(): Category[] {
    return this.categories;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addToCart(product: Product, quantity: number = 1) {
    const currentCart = this.cartItems.value;
    const existingItem = currentCart.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentCart.push({ product, quantity });
    }
    this.cartItems.next([...currentCart]);
  }

  removeFromCart(productId: number) {
    const currentCart = this.cartItems.value.filter(item => item.product.id !== productId);
    this.cartItems.next(currentCart);
  }

  updateCartQuantity(productId: number, quantity: number) {
    const currentCart = this.cartItems.value;
    const item = currentCart.find(i => i.product.id === productId);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
        return;
      }
      this.cartItems.next([...currentCart]);
    }
  }

  getCartTotal(): number {
    return this.cartItems.value.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  }

  placeOrder(order: Order) {
    console.log('Order placed:', order);
    this.orders.push(order);
    this.cartItems.next([]); // Clear cart
  }

  getOrders(): Order[] {
    return this.orders;
  }

  updateStock(productId: number, newStock: number) {
    const product = this.products.find(p => p.id === productId);
    if (product) {
      product.stock = newStock;
    }
  }

  addProduct(product: Product) {
    product.id = this.products.length + 1;
    this.products.push(product);
  }
}
