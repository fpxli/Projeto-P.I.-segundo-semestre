import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { AboutComponent } from './pages/about/about.component';
import { RegisterComponent } from './pages/register/register.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { CartComponent } from './pages/cart/cart.component';
import { ProductComponent } from './pages/product/product.component';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'login', component: LoginComponent },
	{ path: 'cadastro', component: RegisterComponent },
	{ path: 'sobre', component: AboutComponent },
	{ path: 'perfil', component: ProfileComponent },
	{ path: 'carrinho', component: CartComponent },
	{ path: 'promo', component: LandingPageComponent },
	{ path: 'product/:str', component: ProductComponent },
];
