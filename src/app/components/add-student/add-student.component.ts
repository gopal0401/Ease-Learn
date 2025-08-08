import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AddStudentComponent {
  name: string = '';
  age: number | null = null;
  email: string = '';

  constructor(private studentService: StudentService, private router: Router) {}

  addStudent(): void {
    if (this.name && this.age && this.email) {
      const newStudent: Student = {
        id: Date.now(), // or generate a unique ID some other way
        name: this.name,
        age: this.age,
        email: this.email
      };

      this.studentService.addStudent(newStudent);
      alert('Student added successfully!');
      this.router.navigate(['/students']); // navigate to student list
    }
  }
}
