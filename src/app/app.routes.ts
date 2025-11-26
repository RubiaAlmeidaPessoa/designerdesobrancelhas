import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { ServicosComponent } from './pages/servicos/servicos.component';
import { SobreComponent } from './pages/sobre/sobre.component';
import { AgendarComponent } from './pages/agendar/agendar.component';
import { PainelComponent } from './pages/painel/painel.component';
import { ConfirmacaoComponent } from './pages/confirmacao/confirmacao.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'servicos', component: ServicosComponent },
  { path: 'sobre', component: SobreComponent },
  { path: 'agendar', component: AgendarComponent },
  { path: 'painel', component: PainelComponent },
  { path: 'confirmacao', component: ConfirmacaoComponent },
  { path: 'painel', component: PainelComponent, canActivate: [authGuard] },
];

