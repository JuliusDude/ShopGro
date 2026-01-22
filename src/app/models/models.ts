export interface Category {
    id: number;
    name: string;
    description?: string;
}

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    categoryId: number;
    imageUrl: string;
    stock: number;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface User {
    id: number;
    username: string;
    email: string;
    isAdmin: boolean;
    address?: string;
}

export interface Order {
    id: number;
    userId: number;
    items: CartItem[];
    totalAmount: number;
    orderDate: Date;
    status: 'pending' | 'shipped' | 'delivered';
    shippingAddress: string;
}
