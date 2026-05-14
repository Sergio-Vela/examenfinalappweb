import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { Tareaservice } from '../../services/tareaservice';
import { Estadoservice } from '../../services/estadoservice';
import { Tareadto } from '../../interfaces/tareadto';
import { Estadodto } from '../../interfaces/estadodto';
import { FormTarea } from '../form-tarea/form-tarea';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatTableModule,
    MatCardModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatTooltipModule,
    MatDialogModule,
  ],
  templateUrl: './lista-tareas.html',
  styleUrl: './lista-tareas.scss',
})
export class ListaTareas implements OnInit {
  tareas = signal<Tareadto[]>([]);
  estados = signal<Estadodto[]>([]);
  loading = signal(false);
  proyectoId: number | null = null;
  estadoSeleccionado = signal<number | null>(null);
  displayedColumns: string[] = ['nombre', 'detalle', 'estado', 'acciones'];

  constructor(
    private tareaService: Tareaservice,
    private estadoService: Estadoservice,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.proyectoId = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarTareas();
    this.cargarEstados();
  }

  cargarTareas() {
    this.loading.set(true);
    this.tareaService.getTareas().subscribe({
      next: (tareas) => {
        const tareasFiltradas = tareas.filter(t => t.proyectoId === this.proyectoId);
        this.tareas.set(tareasFiltradas);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error al cargar tareas:', error);
        this.loading.set(false);
      },
    });
  }

  cargarEstados() {
    this.estadoService.getEstados().subscribe({
      next: (estados) => {
        this.estados.set(estados);
      },
      error: (error) => {
        console.error('Error al cargar estados:', error);
      },
    });
  }

  filtrarPorEstado(estadoId: number | null) {
    this.estadoSeleccionado.set(estadoId);
    if (estadoId) {
      this.tareaService.getTareasByEstado(estadoId).subscribe({
        next: (tareas) => {
          const tareasFiltradas = tareas.filter(t => t.proyectoId === this.proyectoId);
          this.tareas.set(tareasFiltradas);
        },
      });
    } else {
      this.cargarTareas();
    }
  }

  crearTarea() {
    if (!this.proyectoId) return;
    const dialogRef = this.dialog.open(FormTarea, {
      width: '500px',
      data: { proyectoId: this.proyectoId },
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado) {
        this.tareaService.createTarea(resultado).subscribe({
          next: () => {
            this.cargarTareas();
          },
          error: (error) => {
            console.error('Error al crear tarea:', error);
          },
        });
      }
    });
  }

  editarTarea(tarea: Tareadto) {
    const dialogRef = this.dialog.open(FormTarea, {
      width: '500px',
      data: { tarea, proyectoId: this.proyectoId },
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado && tarea.id) {
        this.tareaService.updateTarea(tarea.id, resultado).subscribe({
          next: () => {
            this.cargarTareas();
          },
          error: (error) => {
            console.error('Error al actualizar tarea:', error);
          },
        });
      }
    });
  }

  eliminarTarea(id: number | undefined) {
    if (id && confirm('¿Está seguro de que desea eliminar esta tarea?')) {
      this.tareaService.deleteTarea(id).subscribe({
        next: () => {
          this.cargarTareas();
        },
        error: (error) => {
          console.error('Error al eliminar tarea:', error);
        },
      });
    }
  }

  volverProyectos() {
    this.router.navigate(['/']);
  }

  obtenerNombreEstado(estadoId: number): string {
    const estado = this.estados().find(e => e.id === estadoId);
    return estado?.nombre || 'Desconocido';
  }
}
