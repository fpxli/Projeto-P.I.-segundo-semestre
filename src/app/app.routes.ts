import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AboutComponent } from './pages/about/about.component';
import { RegisterComponent } from './pages/register/register.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { CartComponent } from './pages/cart/cart.component';
import { ProductComponent } from './pages/product/product.component';
import { HomeComponent } from './pages/home/home.component';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { ListProductComponent } from './pages/list-product/list-product.component';
import { RegisterProductComponent } from './pages/register-product/register-product.component';
import { ProductCatalogComponent } from './pages/product-catalog/product-catalog.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';

export const routes: Routes = [
	{ path: '', component: LandingPageComponent },
	{ path: 'home', component: HomeComponent },
	{ path: 'login', component: LoginComponent },
	{ path: 'cadastro', component: RegisterComponent },
	{ path: 'sobre', component: AboutComponent },
	{ path: 'perfil', component: ProfileComponent },
	{ path: 'carrinho', component: CartComponent },
	{ path: 'product/:str', component: ProductComponent },
	{ path: 'listagem', component: ListProductComponent },
	{ path: 'cadastro-produto', component: RegisterProductComponent },
	{ path: 'alterar-produto/:id', component: RegisterProductComponent },
	{ path: 'catalogo', component: ProductCatalogComponent },
	{ path: 'produto/:id', component: ProductDetailComponent },
	
];
