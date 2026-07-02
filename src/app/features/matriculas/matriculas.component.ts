import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnrollmentService } from '../../core/services/enrollment.service';
import { EstudianteService } from '../../core/services/estudiante.service';
import { Enrollment, EnrollmentRequest, DetailsEnrollment, Estudiante } from '../../core/models/models';

interface DetailForm {
  typePayment: string;
  paymentDescription: string;
}

@Component({
  selector: 'app-matriculas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './matriculas.component.html'
})
export class MatriculasComponent implements OnInit {

  enrollments: Enrollment[] = [];
  estudiantes: Estudiante[] = [];
  loading   = false;
  mensaje   = '';
  showForm  = false;

  // Formulario matrícula
  form: EnrollmentRequest = this.emptyForm();
  details: DetailForm[]   = [this.emptyDetail()];

  readonly paymentTypes = ['Cash', 'Credit Card', 'Debit Card', 'Transfer', 'Yape', 'Plin'];

  constructor(
    private svc: EnrollmentService,
    private estudianteSvc: EstudianteService
  ) {}

  ngOnInit() {
    this.cargar();
    this.estudianteSvc.getAll().subscribe(data => this.estudiantes = data);
  }

  cargar() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: data => { this.enrollments = data; this.loading = false; },
      error: ()   => { this.mensaje = 'Error al cargar matrículas'; this.loading = false; }
    });
  }

  nueva() {
    this.form    = this.emptyForm();
    this.details = [this.emptyDetail()];
    this.showForm = true;
  }

  cancelar() { this.showForm = false; }

  agregarDetalle()   { this.details.push(this.emptyDetail()); }
  quitarDetalle(i: number) { if (this.details.length > 1) this.details.splice(i, 1); }

  registrar() {
    if (!this.form.studentId)   { this.mensaje = 'Selecciona un estudiante'; return; }
    if (!this.form.idCareer)    { this.mensaje = 'Ingresa el ID de carrera';  return; }
    if (!this.form.idPromoter)  { this.mensaje = 'Ingresa el ID de promotor'; return; }
    if (!this.form.totalCost || this.form.totalCost <= 0) { this.mensaje = 'El costo total debe ser mayor a 0'; return; }

    const request: EnrollmentRequest = {
      ...this.form,
      details: this.details.filter(d => d.typePayment && d.paymentDescription)
    };

    if (request.details.length === 0) { this.mensaje = 'Agrega al menos un detalle de pago'; return; }

    this.loading = true;
    this.svc.create(request).subscribe({
      next: enr => {
        this.mensaje  = `Matrícula #${enr.enrollmentId} registrada correctamente`;
        this.showForm = false;
        this.loading  = false;
        this.cargar();
      },
      error: e => {
        this.mensaje = 'Error: ' + (e.error || e.message);
        this.loading = false;
      }
    });
  }

  nombreEstudiante(studentId: number): string {
    const e = this.estudiantes.find(e => e.studentId === studentId);
    return e ? `${e.firstName} ${e.lastName}` : `ID ${studentId}`;
  }

  private emptyForm(): EnrollmentRequest {
    return { studentId: 0, idCareer: 0, idPromoter: 0, totalCost: 0, details: [] };
  }

  private emptyDetail(): DetailForm {
    return { typePayment: 'Cash', paymentDescription: '' };
  }
}
