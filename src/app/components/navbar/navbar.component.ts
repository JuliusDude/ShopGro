import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar">
      <div class="logo">ShopGro</div>
      <ul class="nav-links">
        <li><a (click)="navigate('home')">Home</a></li>
        <li><a (click)="navigate('cart')">Cart</a></li>
        <li><a (click)="navigate('orders')">Orders</a></li> <!-- Placeholder for orders implementation -->
        <li><a (click)="navigate('admin')">Admin</a></li>
      </ul>
    </nav>
  `,
  styles: [`
    .navbar { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; background-color: var(--dark); color: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .logo { font-size: 1.5rem; font-weight: bold; color: white; }
    .nav-links { list-style: none; display: flex; gap: 20px; margin: 0; padding: 0; }
    .nav-links a { color: white; text-decoration: none; cursor: pointer; padding: 0.5rem 1rem; border-radius: 6px; transition: background-color 0.2s; }
    .nav-links a:hover { background-color: var(--dark-hover); }
  `]
})
export class NavbarComponent {
  @Output() navigateEvent = new EventEmitter<string>();

  navigate(page: string) {
    this.navigateEvent.emit(page);
  }
}
