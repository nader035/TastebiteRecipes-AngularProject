import {
  Component,
  computed,
  inject,
  OnChanges,
  OnInit,
  signal,
  SimpleChanges,
} from '@angular/core';
import { RecipesService } from '../../../../services/recipes-service';
import { IRecipe } from '../../../../models/irecipe';
import { Slider } from '../slider/slider';
import { PageContainer } from '../../shared/page-container/page-container';
import { PageTitle } from '../../shared/page-title/page-title';
import { Router } from '@angular/router';
import { CategoryItem } from '../categories/category-item/category-item';
import { RecipeItem } from '../recipes/recipe-item/recipe-item';

@Component({
  selector: 'app-home',
  imports: [Slider, PageContainer, PageTitle, CategoryItem, RecipeItem],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private recipesService = inject(RecipesService);
  private route = inject(Router);
  tags = this.recipesService.loadedTags;
  errorMessage = signal<string>('');
  visibleTags = computed(() => {
    return this.tags().slice(0, 5);
  });
  recipes = this.recipesService.loadedRecipes;
  topRecipes = signal<IRecipe[]>([]);
  popularCategoriesFetching = signal(false);
  topRecipesFetching = signal(false);

  ngOnInit(): void {
    this.popularCategoriesFetching.set(true);

    this.recipesService.getAllRecipesTags().subscribe({
      next: (value) => {},
      complete: () => {
        this.popularCategoriesFetching.set(false);
      },
      error: (error) => {
        this.errorMessage.set('An error occurred while loading tags');
        this.popularCategoriesFetching.set(false);
      },
    });

    this.topRecipesFetching.set(true);
    this.recipesService.getTopRecipes().subscribe({
      next: (value) => {
        this.topRecipes.set(value);
      },
      complete: () => {
        this.topRecipesFetching.set(false);
      },
      error: (error) => {
        this.errorMessage.set('An error occurred while loading recipes');
        this.topRecipesFetching.set(false);
      },
    });
  }

  goToCategories() {
    this.route.navigate(['users', 'categories']);
  }
}
