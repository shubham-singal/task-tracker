import { Component, OnInit } from '@angular/core';
import { Button } from '../button/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [Button, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {

  protected readonly title : string = "Task Tracker";

  constructor() {

  }

  //This is life cycle method
  ngOnInit(): void { 

  }

  toggleAddTask() {
    console.log("toggle");
  }

}
