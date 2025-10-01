import { Component, inject, OnInit, signal } from '@angular/core';
import { RecipesService } from '../../../../services/recipes-service';
import { CategoryItem } from './category-item/category-item';
import { PageContainer } from '../../shared/page-container/page-container';
import { PageTitle } from '../../shared/page-title/page-title';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-categories',
  imports: [RouterOutlet, CategoryItem, PageContainer, PageTitle],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  private recipeServices = inject(RecipesService);
  tags = this.recipeServices.loadedTags;

  isFetching = signal(false);
  errorMessage = signal<string>('');
  ngOnInit(): void {
    this.isFetching.set(true);
    this.recipeServices.getAllRecipesTags().subscribe({
      next: (value) => {},
      complete: () => {
        this.isFetching.set(false);
      },
      error: (error) => {
        this.errorMessage.set('An error occurred while loading tags');
        this.isFetching.set(false);
      },
    });
  }
}
