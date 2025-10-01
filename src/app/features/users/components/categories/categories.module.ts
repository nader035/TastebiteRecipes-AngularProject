import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Categories } from './categories';
import { CategoryDetails } from './category-details/category-details';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: Categories,
      },
      {
        path: ':tag',
        component: CategoryDetails,
      },
    ],
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CategoriesModule {}
