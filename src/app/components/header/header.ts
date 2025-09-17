import { Component, OnInit } from '@angular/core';
import { Button } from '../button/button';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [Button, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {

  protected readonly title : string = "Task Tracker";
  showAddTask!: boolean;
  subscription!: Subscription;


  constructor(private uiService: UiService) {
    this.subscription = this.uiService.onToggle().subscribe((value) => this.showAddTask = value);
  }

  //This is life cycle method
  ngOnInit(): void { 

  }

  toggleAddTask() {
    this.uiService.toggleAddTask();
  }

}
