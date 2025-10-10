import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from './product-list/product-list';
import { FormsModule } from '@angular/forms';
import { TaskManager } from './task-manager/task-manager';
import { AsyncDemo } from './async-demo/async-demo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductList,FormsModule,TaskManager,AsyncDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('product-list-app');
}
