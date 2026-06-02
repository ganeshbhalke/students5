import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ISTUDENT } from '../../modules/students';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

 
  @ViewChild('tableform') tableform!:NgForm
  isineditmode:boolean=false

  @Input() getedit!:ISTUDENT

  @Output() emitaddstudent : EventEmitter<ISTUDENT> = new EventEmitter<ISTUDENT>()
  @Output() emitupdatestudent : EventEmitter<ISTUDENT> = new EventEmitter<ISTUDENT>()


  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getedit'].currentValue){
      this.tableform.form.patchValue(this.getedit)
      this.isineditmode=true
    }
  }

  ngOnInit(): void {
  }

  onsubmit(){
    if(this.tableform.valid){
      let studentobj:ISTUDENT={
        ...this.tableform.value,
        id:Date.now().toString()
      }
this.emitaddstudent.emit(studentobj)
this.tableform.reset()

      
    }
  }

  onupdate(){
    let updatestud:ISTUDENT={
      ...this.tableform.value,
      id:this.getedit.id
    }
    this.emitupdatestudent.emit(updatestud)
    this.tableform.reset()
    this.isineditmode=false
  } 



}
