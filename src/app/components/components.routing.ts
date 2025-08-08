import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "../pages/home/home.component";
import { AddStudentComponent } from "./add-student/add-student.component";
import { StudentListComponent } from "./student-list/student-list.component";
import { NgModel } from "@angular/forms";
import { NgModule } from "@angular/core";
import { Router } from "express";

export const routes: Routes = [

    
     
          { path: 'home', component: HomeComponent },
          { path: 'add', component: AddStudentComponent },
          { path: 'students', component: StudentListComponent },
    
];
@NgModule({
  imports: [RouterModule.forChild(routes)

  ],
  exports: [RouterModule],
} )
export class ComponentsRoutingModule { }