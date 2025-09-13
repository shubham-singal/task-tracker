import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../Task';
import {NgStyle } from "@angular/common";
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons'

@Component({
  selector: 'app-task-item',
  imports: [NgStyle,FontAwesomeModule], // or [FaIconComponent]
  template: `<fa-icon [icon]="faCoffee"></fa-icon>`,
  templateUrl: './task-item.html',
  styleUrl: './task-item.css'
})
export class TaskItem {

  @Input() task!: Task;
  faTimes = faTimes;
  @Output() onDeleteTask: EventEmitter<Task> = new EventEmitter();

  onDelete(task: Task) {
    this.onDeleteTask.emit(task);
  }

}
