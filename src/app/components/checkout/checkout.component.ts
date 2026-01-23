import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { GroceryService } from '../../services/grocery.service';
import { Order, CartItem } from '../../models/models';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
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
