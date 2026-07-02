// ============================================================
// MODELOS: mapean el JSON del backend
// ============================================================

export interface Estudiante {
  studentId?: number;
  firstName: string;
  lastName: string;
  email: string;
  documentType: string;   // 'DNI' | 'CE' | 'PASS'
  numberType: string;
  phone: string;
  status?: boolean;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  restoredAt?: string;
}

export interface DetailsEnrollment {
  idDetailsEnrollment?: number;
  typePayment: string;    // 'Cash'|'Credit Card'|'Debit Card'|'Transfer'|'Yape'|'Plin'
  paymentDescription: string;
  status?: boolean;
  enrollmentId?: number;
}

export interface Enrollment {
  enrollmentId?: number;
  registrationDate?: string;
  studentId: number;
  idCareer: number;
  idPromoter: number;
  totalCost: number;
  details?: DetailsEnrollment[];
}

// DTO para crear una matrícula completa
export interface EnrollmentRequest {
  studentId: number;
  idCareer: number;
  idPromoter: number;
  totalCost: number;
  details: { typePayment: string; paymentDescription: string }[];
}
