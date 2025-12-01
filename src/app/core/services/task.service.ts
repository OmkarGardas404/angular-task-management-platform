import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface TaskItem {
  id: string;
  todo: string;
  completed: boolean;
  userId: number
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private baseURL = 'https://dummyjson.com/todos';
  constructor(private http: HttpClient) {}

  getTasks(): Observable<any> {
    return this.http.get(this.baseURL);
  }
  getTasksById(id: number): Observable<any> {
    return this.http.get(`${this.baseURL}/${id}`);
  }
  addTask(task: any) {
    this.http.post(`${this.baseURL}/add`, task);
  }
  updateTask(task: any) {
    this.http.put(`${this.baseURL}/${task.id}`, task);
  }
  deleteTask(id: number): Observable<any> {
    return this.http.delete(`${this.baseURL}/${id}`);
  }
}
