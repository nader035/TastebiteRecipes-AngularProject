import { Component, input, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category-item',
  imports: [RouterLink],
  templateUrl: './category-item.html',
  styleUrl: './category-item.css',
  encapsulation: ViewEncapsulation.None,
})
export class CategoryItem {
  tag = input<string>('');
}
