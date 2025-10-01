import { inject, Injectable, signal } from '@angular/core';
import { IRecipe } from '../models/irecipe';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RecipesService {
  private httpClient = inject(HttpClient);
  private URL = 'https://dummyjson.com/';
  recipes = signal<IRecipe[]>([]);
  tags = signal<string[]>([]);
  loadedRecipes = this.recipes.asReadonly();
  loadedTags = this.tags.asReadonly();
  getRecipes() {
    return this.httpClient.get<{ recipes: IRecipe[] }>(this.URL + 'recipes').pipe(
      map((data) => data.recipes),
      tap((recipes) => {
        this.recipes.set(recipes);
      })
    );
  }
  getTopRecipes() {
    return this.httpClient
      .get<{ recipes: IRecipe[] }>(this.URL + 'recipes?sortBy=rating&limit=6&order=desc')
      .pipe(
        map((data) => data.recipes),
        tap((recipes) => {
          this.recipes.set(recipes);
        })
      );
  }
  getSingleRecipe(id: string) {
    return this.httpClient.get<IRecipe>(this.URL + 'recipes/' + id);
  }

  searchRecipes(query: string) {
    return this.httpClient.get<{ recipes: IRecipe[] }>(this.URL + 'recipes/search?q=' + query).pipe(
      map((data) => data.recipes),
      tap((recipes) => {
        this.recipes.set(recipes);
      })
    );
  }

  sortRecipesByField(fieldName: string, order: string) {
    return this.httpClient
      .get<{ recipes: IRecipe[] }>(this.URL + `recipes?sortBy=${fieldName}&order=${order}`)
      .pipe(
        map((data) => data.recipes),
        tap((recipes) => {
          this.recipes.set(recipes);
        })
      );
  }

  getRecipesByMealType(mealType: string) {
    return this.httpClient
      .get<{ recipes: IRecipe[] }>(this.URL + 'recipes/meal-type/' + mealType)
      .pipe(
        map((data) => data.recipes),
        tap((recipes) => {
          this.recipes.set(recipes);
        })
      );
  }
  getAllRecipesTags() {
    return this.httpClient.get<string[]>(this.URL + 'recipes/tags').pipe(
      map((data) => data),
      tap((tags) => {
        this.tags.set(tags);
      })
    );
  }
  getRecipeWithTag(tag: string) {
    return this.httpClient.get<{ recipes: IRecipe[] }>(this.URL + 'recipes/tag/' + tag).pipe(
      map((data) => data.recipes),
      tap((recipes) => {
        this.recipes.set(recipes);
      })
    );
  }
}
