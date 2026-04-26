import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { debounceTime, finalize } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { Patient } from '../../services/models';

@Component({
  selector: 'df-patients',
  standalone: true,
  imports: [
    DatePipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatTableModule
  ],
  templateUrl: './patients.component.html',
  styleUrl: './patients.component.scss'
})
export class PatientsComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly dialog = inject(MatDialog);

  @ViewChild(MatPaginator) paginator?: MatPaginator;

  readonly search = inject(FormBuilder).nonNullable.control('');
  readonly columns = ['name', 'phone', 'email', 'bloodGroup', 'createdAt', 'actions'];
  patients: Patient[] = [];
  total = 0;
  loading = false;
  error = '';

  ngOnInit(): void {
    this.load();
    this.search.valueChanges.pipe(debounceTime(350)).subscribe(() => {
      if (this.paginator) {
        this.paginator.pageIndex = 0;
      }
      this.load();
    });
  }

  load(event?: PageEvent): void {
    const page = event?.pageIndex ?? this.paginator?.pageIndex ?? 0;
    const size = event?.pageSize ?? this.paginator?.pageSize ?? 10;
    this.loading = true;
    this.api.patients(this.search.value, page, size).pipe(finalize(() => this.loading = false)).subscribe({
      next: (result) => {
        this.patients = result.content;
        this.total = result.totalElements;
      },
      error: () => this.error = 'Patients could not be loaded.'
    });
  }

  open(patient?: Patient): void {
    this.dialog.open(PatientDialogComponent, { data: patient, width: '560px' })
      .afterClosed()
      .subscribe((saved) => {
        if (saved) {
          this.load();
        }
      });
  }

  remove(patient: Patient): void {
    if (!patient.id || !confirm(`Delete ${patient.name}?`)) {
      return;
    }
    this.api.deletePatient(patient.id).subscribe(() => this.load());
  }
}

@Component({
  selector: 'df-patient-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatDialogModule, MatFormFieldModule, MatInputModule],
  template: `
    <h2 mat-dialog-title>{{ data?.id ? 'Edit patient' : 'New patient' }}</h2>
    <form mat-dialog-content [formGroup]="form" class="dialog-form">
      <mat-form-field appearance="outline">
        <mat-label>Name</mat-label>
        <input matInput formControlName="name">
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Phone</mat-label>
        <input matInput formControlName="phone">
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Email</mat-label>
        <input matInput formControlName="email">
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Address</mat-label>
        <textarea matInput formControlName="address"></textarea>
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Date of birth</mat-label>
        <input matInput type="date" formControlName="dob">
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Blood group</mat-label>
        <input matInput formControlName="bloodGroup">
      </mat-form-field>
      @if (error) {
        <p class="error-text">{{ error }}</p>
      }
    </form>
    <div mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" type="button" (click)="save()">Save</button>
    </div>
  `,
  styles: [`
    .dialog-form {
      display: grid;
      gap: 12px;
      padding-top: 8px;
    }
  `]
})
export class PatientDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(ApiService);
  private readonly dialogRef = inject(MatDialogRef<PatientDialogComponent>);
  readonly data = inject<Patient | undefined>(MAT_DIALOG_DATA);
  error = '';

  readonly form = this.fb.nonNullable.group({
    name: [this.data?.name ?? '', Validators.required],
    phone: [this.data?.phone ?? '', [Validators.required, Validators.pattern(/^[0-9+\-\s]{8,20}$/)]],
    email: [this.data?.email ?? '', Validators.email],
    address: [this.data?.address ?? ''],
    dob: [this.data?.dob ?? ''],
    bloodGroup: [this.data?.bloodGroup ?? '']
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const request = this.form.getRawValue();
    const action = this.data?.id
      ? this.api.updatePatient(this.data.id, request)
      : this.api.createPatient(request);
    action.subscribe({
      next: () => this.dialogRef.close(true),
      error: (err) => this.error = err?.error?.message ?? 'Patient could not be saved.'
    });
  }
}
