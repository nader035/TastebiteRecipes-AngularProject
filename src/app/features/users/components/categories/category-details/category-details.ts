import { Component, inject, OnInit, signal } from '@angular/core';
import { PageContainer } from '../../../shared/page-container/page-container';
import { PageTitle } from '../../../shared/page-title/page-title';
import { ActivatedRoute } from '@angular/router';
import { IRecipe } from '../../../../../models/irecipe';
import { RecipesService } from '../../../../../services/recipes-service';
import { RecipeItem } from "../../recipes/recipe-item/recipe-item";

@Component({
  selector: 'app-category-details',
  imports: [PageContainer, PageTitle, RecipeItem],
  templateUrl: './category-details.html',
  styleUrl: './category-details.css',
})
export class CategoryDetails implements OnInit {
  private activedRoute = inject(ActivatedRoute);
  private recipesService = inject(RecipesService);
  tag = signal('');
  recipes = this.recipesService.loadedRecipes;
  isFetching = signal(false);
  errorMessage = signal('');
  ngOnInit(): void {
    this.activedRoute.params.subscribe((params) => {
      this.tag.set(params['tag']);
    });
    this.isFetching.set(true);
    this.recipesService.getRecipeWithTag(this.tag()).subscribe({
      next: (val) => {},
      complete: () => {
        this.isFetching.set(false);
      },
      error: (err) => {
        this.isFetching.set(false);
        this.errorMessage.set('Failed to load recipes. Please try again later.');
      },
    });
  }
}
