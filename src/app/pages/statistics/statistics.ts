import { Component } from '@angular/core';
import { TaskService } from '../../services/task';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './statistics.html'
})

export class Statistics {
  totalHours = 0;
  imageUrl = '';

  constructor(private taskService: TaskService) {
    const tasks = this.taskService.getTask();
    this.totalHours = tasks.reduce((sum, t) => sum + t.duration, 0);
    if(this.totalHours < 5){
      this.imageUrl = 'https://media.istockphoto.com/id/962578498/photo/thumb-down-emoji-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=GGv5HAsAjdC2ZusggsE62hD26sRKeB3uiaEmIjBTcAY=';
    } 
    else if(this.totalHours > 10){
      this.imageUrl = 'https://png.pngtree.com/png-clipart/20241201/original/pngtree-thumbs-up-emoji-png-image_17458519.png';
    }
    else{
      this.imageUrl = 'https://m.media-amazon.com/images/I/812mS4kuq4L.png';
    }
  }
}
