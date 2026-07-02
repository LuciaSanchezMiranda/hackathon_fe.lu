import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { EstudiantesComponent } from './features/estudiantes/estudiantes.component';
import { MatriculasComponent } from './features/matriculas/matriculas.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'estudiantes', component: EstudiantesComponent },
      { path: 'matriculas',  component: MatriculasComponent },
      { path: '',            redirectTo: 'estudiantes', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'estudiantes' }
];
