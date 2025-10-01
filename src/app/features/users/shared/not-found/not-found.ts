import { Component } from '@angular/core';
import { PageContainer } from "../page-container/page-container";
import { CategoriesModule } from "../../components/categories/categories.module";

@Component({
  selector: 'app-not-found',
  imports: [PageContainer, CategoriesModule],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css'
})
export class NotFound {

}
