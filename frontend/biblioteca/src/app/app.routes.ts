import { Routes } from '@angular/router';
import { ListaProyectos } from './components/lista-proyectos/lista-proyectos';
import { ListaTareas } from './components/lista-tareas/lista-tareas';

export const routes: Routes = [
  {
    path: '',
    component: ListaProyectos
  },
  {
    path: 'tareas/:id',
    component: ListaTareas
  }
];