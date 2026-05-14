import { Component, Inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Proyectodto } from '../../interfaces/proyectodto';

export interface FormProyectoData {
  proyecto?: Proyectodto;
}

@Component({
  selector: 'app-form-proyecto',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './form-proyecto.html',
  styleUrl: './form-proyecto.scss',
})
export class FormProyecto implements OnInit {
  form!: FormGroup;
  isEditing = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<FormProyecto>,
    @Inject(MAT_DIALOG_DATA) public data: FormProyectoData
  ) {
    this.isEditing = !!data.proyecto;
  }

  ngOnInit() {
    this.inicializarFormulario();
  }

  inicializarFormulario() {
    this.form = this.fb.group({
      nombre: [this.data.proyecto?.nombre || '', Validators.required],
      detalle: [this.data.proyecto?.detalle || '', Validators.required],
    });
  }

  guardar() {
    if (this.form.valid) {
      const formValue = this.form.value;
      const proyecto: Proyectodto = {
        ...formValue,
        id: this.data.proyecto?.id,
      };
      this.dialogRef.close(proyecto);
    }
  }

  cancelar() {
    this.dialogRef.close();
  }
}
