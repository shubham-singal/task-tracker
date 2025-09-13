import { Component, OnInit } from '@angular/core';
import {Task} from '../../Task';
import {TASKS} from '../../mock-tasks';
import { NgFor } from '@angular/common';
import { TaskItem } from '../task-item/task-item';
import { TaskService } from '../../services/task.service';
import { AddTask } from '../add-task/add-task';

@Component({
  selector: 'app-tasks',
  imports: [NgFor, TaskItem, AddTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  
  constructor(private taskService: TaskService) {

  }

  //What does ngOnInit do
  ngOnInit(): void {
    this.taskService.getTasks().subscribe((tasks) => this.tasks = tasks); //What are observables and how does it work? Why do we need to subscribe to it?
  }

  deleteTask(task: Task) {
    this.taskService.deleteTask(task).subscribe(() => (this.tasks = this.tasks.filter((t) => t.id !== task.id)));
  }

  toggleReminder(task: Task) {
    task.reminder = !task.reminder;
    this.taskService.updateTaskReminder(task).subscribe();
  }

  addTask(task: Task) {
    this.taskService.addTask(task).subscribe((task) => this.tasks.push(task));
  }

}
