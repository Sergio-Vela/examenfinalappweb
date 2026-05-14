import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Proyectoservice } from '../../services/proyectoservice';
import { Proyectodto } from '../../interfaces/proyectodto';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormProyecto } from '../form-proyecto/form-proyecto';

@Component({
  selector: 'app-lista-proyectos',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatTableModule,
    MatCardModule,
    MatIconModule,
    MatDialogModule,
    MatTooltipModule,
    MatInputModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './lista-proyectos.html',
  styleUrl: './lista-proyectos.scss',
})
export class ListaProyectos implements OnInit {
  proyectos = signal<Proyectodto[]>([]);
  loading = signal(false);
  displayedColumns: string[] = ['nombre', 'detalle', 'acciones'];

  constructor(
    private proyectoService: Proyectoservice,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.cargarProyectos();
  }

  cargarProyectos() {
    this.loading.set(true);
    this.proyectoService.getProyectos().subscribe({
      next: (proyectos) => {
        this.proyectos.set(proyectos);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error al cargar proyectos:', error);
        this.loading.set(false);
      },
    });
  }

  verTareas(proyectoId: number | undefined) {
    if (proyectoId) {
      this.router.navigate(['/tareas', proyectoId]);
    }
  }

  abrirFormularioProyecto() {
    const dialogRef = this.dialog.open(FormProyecto, {
      width: '500px',
      data: {},
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado) {
        this.proyectoService.createProyecto(resultado).subscribe({
          next: () => {
            this.cargarProyectos();
          },
          error: (error) => {
            console.error('Error al crear proyecto:', error);
          },
        });
      }
    });
  }

  editarProyecto(proyecto: Proyectodto) {
    const dialogRef = this.dialog.open(FormProyecto, {
      width: '500px',
      data: { proyecto },
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado && proyecto.id) {
        this.proyectoService.updateProyecto(proyecto.id, resultado).subscribe({
          next: () => {
            this.cargarProyectos();
          },
          error: (error) => {
            console.error('Error al actualizar proyecto:', error);
          },
        });
      }
    });
  }

  eliminarProyecto(id: number | undefined) {
    if (id && confirm('¿Está seguro de que desea eliminar este proyecto?')) {
      this.proyectoService.deleteProyecto(id).subscribe({
        next: () => {
          this.cargarProyectos();
        },
        error: (error) => {
          console.error('Error al eliminar proyecto:', error);
        },
      });
    }
  }
}
