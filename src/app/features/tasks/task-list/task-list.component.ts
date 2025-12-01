import { NgFor } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { TaskItem, TaskService } from '../../../core/services/task.service';
import { Router } from '@angular/router';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-task-list',
  imports: [NgFor],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  tasks: TaskItem[] = [];
  private taskService = inject(TaskService);
  private router = inject(Router);
  private userService = inject(UserService);
  ngOnInit(): void {
      this.taskService.getTasks().subscribe(data => {
        this.tasks = data.todos.filter((item: TaskItem) => item.id === this.userService.getCurrentUserId());
      });
  }
}
