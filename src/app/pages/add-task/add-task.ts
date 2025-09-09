import { Component } from '@angular/core';
import { TaskService } from '../../services/task';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-task.html' 
})

export class AddTask {
  title = '';
  subject = '';
  duration = 1;
  date = new Date();

  constructor(private TaskService: TaskService, private router: Router) {

  }

  addTask() {
    this.TaskService.addTask({
      title: this.title,
      subject: this.subject,
      duration: this.duration,
      date: this.date
    });
    this.router.navigate(['/']);
  }
}
