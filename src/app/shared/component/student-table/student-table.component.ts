import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ISTUDENT } from '../../modules/students';
import { MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  @Input() getstudentArr!:Array<ISTUDENT>

@Output() emitremove :EventEmitter<string> =new EventEmitter<string>()
@Output() emitedit :EventEmitter<ISTUDENT> =new EventEmitter<ISTUDENT>()


  constructor(private _matdilog:MatDialog) { }

  ngOnInit(): void {
  }

  onremove(sid:string){

let config = new MatDialogConfig()
config.width='400px',
config.data=`Are You Sure Delete Data`,
config.disableClose=true

let matdilog = this._matdilog.open(GetConfirmComponent ,config)
matdilog.afterClosed().subscribe(isconform=>{
  if(isconform){
this.emitremove.emit(sid)

  }
})
  }

  onedit(stude:ISTUDENT){
this.emitedit.emit(stude)
  }

}
