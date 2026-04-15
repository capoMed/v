import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Component pages
import { ProductsComponent } from "./products/products.component";
import { ProductDetailComponent } from "./product-detail/product-detail.component";
import { AddProductComponent } from "./add-product/add-product.component";
import { OrdersComponent } from "./orders/orders.component";
import { OrdersDetailsComponent } from "./orders-details/orders-details.component";
import { CustomersComponent } from "./customers/customers.component";
import { CartComponent } from "./cart/cart.component";
import { CheckoutComponent } from "./checkout/checkout.component";
import { SellersComponent } from "./sellers/sellers.component";
import { SellerDetailsComponent } from "./seller-details/seller-details.component";
import { AdsListComponent } from "./ads/ads-list.component";
import { AddAdComponent } from "./ads/add-ad.component";
import { DealsListComponent } from "./deals-management/deals-list.component";
import { MarketplaceProductsListComponent } from "./products-management/marketplace-products-list.component";
import { MarketplaceListComponent } from "./marketplace/marketplace-list.component";
import { WishlistComponent } from "./wishlist/wishlist.component";
import { UserOrdersComponent } from "./user-orders/user-orders.component";
import { ShippingComponent } from "./shipping/shipping.component";
import { WinnersComponent } from "./winners/winners.component";

const routes: Routes = [
  {
    path: "products",
    component: ProductsComponent
  },
  {
    path: "product-detail",
    component: ProductDetailComponent
  },
  {
    path: "add-product",
    component: AddProductComponent
  },
  {
    path: "orders",
    component: OrdersComponent
  },
  {
    path: "order-details",
    component: OrdersDetailsComponent
  },
  {
    path: "customers",
    component: CustomersComponent
  },
  {
    path: "cart",
    component: CartComponent
  },
  {
    path: "checkout",
    component: CheckoutComponent
  },
  {
    path: "sellers",
    component: SellersComponent
  },
  {
    path: "seller-details",
    component: SellerDetailsComponent
  },
  {
    path: "ads/list",
    component: AdsListComponent
  },
  {
    path: "ads/add",
    component: AddAdComponent
  },
  {
    path: "deals/list",
    component: DealsListComponent
  },
  {
    path: "products/list",
    component: MarketplaceProductsListComponent
  },
  {
    path: "ads",
    component: MarketplaceListComponent
  },
  {
    path: "deals",
    component: MarketplaceListComponent
  },
  {
    path: "wishlist",
    component: WishlistComponent
  },
  {
    path: "orders/sales",
    component: UserOrdersComponent
  },
  {
    path: "orders/purchases",
    component: UserOrdersComponent
  },
  {
    path: "shipping",
    component: ShippingComponent
  },
  {
    path: "orders/winners",
    component: WinnersComponent
  }






];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class EcommerceRoutingModule {}
