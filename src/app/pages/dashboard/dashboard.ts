import { Component } from '@angular/core';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})

export class Dashboard {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {
    this.tasks = this.taskService.getTask();
  }

  deleteTask(id: number) {
    this.taskService.removeTask(id);
    this.tasks = this.taskService.getTask();
  }
  
}
