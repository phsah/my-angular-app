import { Injectable } from '@angular/core';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})

export class TaskService {
  private tasks: Task[] = [];
  private nextId = 1;

  getTask(): Task[] {
    return this.tasks;
  }

  addTask(task: Omit<Task, 'id'>) {
    const newTask: Task = {id: this.nextId++, ...task};
    this.tasks.push(newTask);
  }

  removeTask(id: number) {
    this.tasks = this.tasks.filter(x => x.id !== id);
    
  }
}
