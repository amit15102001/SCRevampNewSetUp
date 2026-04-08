import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { BuyOnlineComponent } from "./buy-online/buy-online.component";
import { ProductsListerComponent } from "./products-lister/products-lister.component";
import { ProductsComponent } from "./products.component";
import { ProductFormComponent } from "./products-list/product-form/product-form.component";

const routes: Routes = [
  {
    path: "",
    component: ProductsComponent,
    children: [
      { path: "", component: ProductsListerComponent },
      { path: "buyOnline", component: BuyOnlineComponent },

      { path: "product", component: ProductFormComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductsRoutingModule {}
