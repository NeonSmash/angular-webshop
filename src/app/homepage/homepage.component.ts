import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

interface Product { id: number; name: string; category: string; price: number; icon: string; detail: string; }

@Component({
  standalone: true,
  selector: 'app-homepage',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css'
})
export class HomepageComponent {
  query = '';
  category = 'All';
  selected: Product | null = null;
  cart: Record<number, number> = {};
  readonly categories = ['All', 'Computing', 'Accessories', 'Networking'];
  readonly products: Product[] = [
    { id: 1, name: 'Workstation Pro 14', category: 'Computing', price: 329990, icon: '▰', detail: 'Portable workstation concept for everyday business and development tasks.' },
    { id: 2, name: 'Studio Display 27', category: 'Computing', price: 89990, icon: '▣', detail: '27-inch display concept for a comfortable workspace.' },
    { id: 3, name: 'Mechanical Keyboard', category: 'Accessories', price: 24990, icon: '▤', detail: 'Full-size mechanical keyboard with a tactile typing experience.' },
    { id: 4, name: 'Precision Mouse', category: 'Accessories', price: 13990, icon: '◉', detail: 'Ergonomic wireless mouse for everyday productivity.' },
    { id: 5, name: 'Wi-Fi 6 Router', category: 'Networking', price: 34990, icon: '⌁', detail: 'Dual-band router concept for a modern home network.' },
    { id: 6, name: 'USB-C Dock', category: 'Accessories', price: 19990, icon: '▥', detail: 'Compact multiport dock for monitors and peripherals.' }
  ];
  get filtered(): Product[] {
    const q = this.query.trim().toLowerCase();
    return this.products.filter(p => (this.category === 'All' || p.category === this.category) && (p.name + ' ' + p.category).toLowerCase().includes(q));
  }
  get count(): number { return Object.values(this.cart).reduce((a,b) => a+b, 0); }
  get total(): number { return this.products.reduce((sum,p) => sum + p.price * (this.cart[p.id] || 0), 0); }
  add(p: Product): void { this.cart = {...this.cart, [p.id]: (this.cart[p.id] || 0) + 1}; }
  remove(p: Product): void { this.cart = {...this.cart, [p.id]: Math.max(0, (this.cart[p.id] || 0) - 1)}; }
}
