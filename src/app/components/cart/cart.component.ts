import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroceryService } from '../../services/grocery.service';
import { CartItem } from '../../models/models';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent implements OnInit {
  @Output() navigateEvent = new EventEmitter<string>();
  cartItems: CartItem[] = [];
  totalAmount: number = 0;

  constructor(private groceryService: GroceryService) { }

  ngOnInit(): void {
    this.groceryService.cart$.subscribe(items => {
      this.cartItems = items;
      this.totalAmount = this.groceryService.getCartTotal();
    });
  }

  updateQuantity(item: CartItem, change: number) {
    this.groceryService.updateCartQuantity(item.product.id, item.quantity + change);
  }

  removeItem(productId: number) {
    this.groceryService.removeFromCart(productId);
  }

  proceedToCheckout() {
    this.navigateEvent.emit('checkout');
  }
}
