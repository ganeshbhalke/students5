import { Component, OnInit } from '@angular/core';
import { ISTUDENT } from '../../modules/students';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-gana-dashboared',
  templateUrl: './student-gana-dashboared.component.html',
  styleUrls: ['./student-gana-dashboared.component.scss']
})
export class StudentGanaDashboaredComponent implements OnInit {

   
   studentArr! :Array<ISTUDENT>
  constructor(private _snackbar:SnackbarService) { }

  getedit!:ISTUDENT

  ngOnInit(): void {
this.studentArr = []  
}

  onaddstud(stud:ISTUDENT){
    this.studentArr.push(stud)
    this._snackbar.opensnackbar(`Student Information Added Successfully!!!`)
  }

  onremove(sid:string){
    let getindex = this.studentArr.findIndex(t=>t.id===sid)
    this.studentArr.splice(getindex,1)
    this._snackbar.opensnackbar(`Student Information Delete Successfully!!!`)
  }

  onedit(edit:ISTUDENT){
this.getedit=edit
  }

  updated(ustudent:ISTUDENT){
    let getindex = this.studentArr.findIndex(t=>t.id===ustudent.id)
    this.studentArr[getindex]=ustudent
    this._snackbar.opensnackbar(`Student Information Updated Successfully!!!`)
  }


}
