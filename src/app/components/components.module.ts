import { NgModule } from "@angular/core";
import { ComponentsRoutingModule } from "./components.routing";
import { AddStudentComponent } from "./add-student/add-student.component";
import { HeaderComponent } from "./header/header.component";
import { StudentListComponent } from "./student-list/student-list.component";
import { RouterModule } from "@angular/router";

@NgModule({
    imports: [RouterModule,ComponentsRoutingModule ,AddStudentComponent,HeaderComponent,StudentListComponent],
    exports: [],
    declarations: [],
    providers: []
}
)
export class ComponentsModule { 

}