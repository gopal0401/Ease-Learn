import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [];
  private idCounter = 1;

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: any): void {
    this.students.push(student);
    console.log('Student added:', student);
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}
