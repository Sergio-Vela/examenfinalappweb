import { Component, Inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Tareadto } from '../../interfaces/tareadto';
import { Estadodto } from '../../interfaces/estadodto';
import { Estadoservice } from '../../services/estadoservice';

export interface FormTareaData {
  tarea?: Tareadto;
  proyectoId: number;
}

@Component({
  selector: 'app-form-tarea',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './form-tarea.html',
  styleUrl: './form-tarea.scss',
})
export class FormTarea implements OnInit {
  form!: FormGroup;
  estados = signal<Estadodto[]>([]);
  isEditing = false;

  constructor(
    private fb: FormBuilder,
    private estadoService: Estadoservice,
    public dialogRef: MatDialogRef<FormTarea>,
    @Inject(MAT_DIALOG_DATA) public data: FormTareaData
  ) {
    this.isEditing = !!data.tarea;
  }

  ngOnInit() {
    this.cargarEstados();
    this.inicializarFormulario();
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

  inicializarFormulario() {
    this.form = this.fb.group({
      nombre: [this.data.tarea?.nombre || '', Validators.required],
      detalle: [this.data.tarea?.detalle || '', Validators.required],
      estadoId: [this.data.tarea?.estadoId || '', Validators.required],
    });
  }

  guardar() {
    if (this.form.valid) {
      const formValue = this.form.value;
      const tarea: Tareadto = {
        ...formValue,
        proyectoId: this.data.proyectoId,
        id: this.data.tarea?.id,
      };
      this.dialogRef.close(tarea);
    }
  }

  cancelar() {
    this.dialogRef.close();
  }
}
