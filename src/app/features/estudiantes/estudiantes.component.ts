import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EstudianteService } from '../../core/services/estudiante.service';
import { Estudiante } from '../../core/models/models';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiantes.component.html'
})
export class EstudiantesComponent implements OnInit {

  estudiantes: Estudiante[] = [];
  loading  = false;
  mensaje  = '';
  showForm = false;
  editando = false;
  form: Estudiante = this.emptyForm();
  archivoImport: File | null = null;

  readonly tiposDoc = ['DNI', 'CE', 'PASS'];

  constructor(private svc: EstudianteService) {}

  ngOnInit() { this.cargar(); }

  cargar() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: data => { this.estudiantes = data; this.loading = false; },
      error: ()   => { this.mensaje = 'Error al cargar estudiantes'; this.loading = false; }
    });
  }

  nuevo()                   { this.form = this.emptyForm(); this.editando = false; this.showForm = true; }
  editar(e: Estudiante)     { this.form = { ...e }; this.editando = true; this.showForm = true; }
  cancelar()                { this.showForm = false; }

  guardar() {
    const obs = this.editando
      ? this.svc.update(this.form.studentId!, this.form)
      : this.svc.create(this.form);
    obs.subscribe({
      next: () => { this.mensaje = this.editando ? 'Estudiante actualizado' : 'Estudiante creado'; this.showForm = false; this.cargar(); },
      error: e  => { this.mensaje = 'Error: ' + (e.error || e.message); }
    });
  }

  eliminar(e: Estudiante) {
    if (!confirm(`¿Desactivar a "${e.firstName} ${e.lastName}"?`)) return;
    this.svc.delete(e.studentId!).subscribe({
      next: msg => { this.mensaje = msg; e.status = false; },
      error: err => { this.mensaje = 'Error: ' + (err.error || err.message); }
    });
  }

  restaurar(e: Estudiante) {
    if (!confirm(`¿Restaurar a "${e.firstName} ${e.lastName}"?`)) return;
    this.svc.restaurar(e.studentId!).subscribe({
      next: msg => { this.mensaje = msg; e.status = true; },
      error: err => { this.mensaje = 'Error: ' + (err.error || err.message); }
    });
  }

  exportarExcel() { this.svc.exportarExcel().subscribe(b => this.descargar(b, 'estudiantes.xlsx')); }
  exportarPDF()   { this.svc.exportarPDF().subscribe(b => this.descargar(b, 'estudiantes.pdf')); }

  private descargar(blob: Blob, nombre: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nombre; a.click();
    URL.revokeObjectURL(url);
  }

  onArchivoSeleccionado(e: Event) {
    this.archivoImport = (e.target as HTMLInputElement).files?.[0] ?? null;
  }

  importarCSV() {
    if (!this.archivoImport) { this.mensaje = 'Selecciona un archivo primero'; return; }
    this.loading = true;
    this.svc.importarCSV(this.archivoImport).subscribe({
      next: msg => { this.mensaje = msg; this.archivoImport = null; this.loading = false; this.cargar(); },
      error: err => { this.mensaje = 'Error al importar: ' + (err.error || err.message); this.loading = false; }
    });
  }

  private emptyForm(): Estudiante {
    return { firstName: '', lastName: '', email: '', documentType: 'DNI', numberType: '', phone: '' };
  }
}
