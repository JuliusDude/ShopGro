import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { GroceryService } from '../../services/grocery.service';
import { Order, CartItem } from '../../models/models';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="checkout-container">
      <h2>Checkout</h2>
      
      <div class="order-summary">
        <h3>Order Summary</h3>
        <div *ngFor="let item of cartItems">
          {{ item.product.name }} x {{ item.quantity }} - {{ item.product.price * item.quantity | currency }}
        </div>
        <hr>
        <strong>Total: {{ totalAmount | currency }}</strong>
      </div>

      <form #checkoutForm="ngForm" (ngSubmit)="onSubmit(checkoutForm)" class="checkout-form">
        <h3>Shipping Details</h3>
        
        <div class="form-group">
          <label for="name">Full Name</label>
          <input type="text" id="name" name="name" required ngModel #name="ngModel">
          <div *ngIf="name.invalid && name.touched" class="error">Name is required</div>
        </div>

        <div class="form-group">
          <label for="address">Address</label>
          <textarea id="address" name="address" required ngModel #address="ngModel" rows="3"></textarea>
          <div *ngIf="address.invalid && address.touched" class="error">Address is required</div>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" required email ngModel #email="ngModel">
          <div *ngIf="email.invalid && email.touched" class="error">Valid email is required</div>
        </div>
        
        <button type="submit" [disabled]="checkoutForm.invalid || cartItems.length === 0">Place Order</button>
      </form>
    </div>
  `,
  styles: [`
    .checkout-container { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding: 20px; max-width: 1000px; margin: 0 auto; background-color: var(--background); min-height: calc(100vh - 60px); }
    .order-summary { background: white; padding: 20px; border-radius: 8px; height: fit-content; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .order-summary h3 { color: var(--text); margin-bottom: 15px; }
    .order-summary div { padding: 8px 0; color: var(--text); }
    .order-summary strong { color: var(--primary); font-size: 1.2rem; }
    .checkout-form { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .checkout-form h3 { color: var(--text); margin-bottom: 20px; }
    .form-group { margin-bottom: 20px; }
    label { display: block; margin-bottom: 5px; font-weight: 600; color: var(--text); }
    input, textarea { width: 100%; padding: 10px; border: 1px solid var(--border); border-radius: 6px; transition: border-color 0.2s; }
    input:focus, textarea:focus { outline: none; border-color: var(--primary); }
    .error { color: var(--danger); font-size: 0.9em; margin-top: 5px; }
    button { width: 100%; padding: 15px; background: var(--primary); color: white; border: none; border-radius: 6px; font-size: 1.1em; cursor: pointer; font-weight: 600; transition: background-color 0.2s; }
    button:hover { background: var(--primary-hover); }
    button:disabled { background: var(--border); color: var(--text-light); cursor: not-allowed; }
  `]
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalAmount: number = 0;

  constructor(private groceryService: GroceryService) { }

  ngOnInit(): void {
    this.groceryService.cart$.subscribe(items => {
      this.cartItems = items;
      this.totalAmount = this.groceryService.getCartTotal();
    });
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      const order: Order = {
        id: Math.floor(Math.random() * 10000),
        userId: 1, // Mock User ID
        items: [...this.cartItems],
        totalAmount: this.totalAmount,
        orderDate: new Date(),
        status: 'pending',
        shippingAddress: form.value.address
      };

      this.groceryService.placeOrder(order);
      alert('Order Placed Successfully!');
      form.reset();
    }
  }
}
