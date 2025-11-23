import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';
import { TASKS_ENDPOINT } from '../../../shared/constant';

// export const TASKS_ENDPOINT = 'http://localhost:3000/tasks'; // GLOBAL CONSTANT

@Injectable({
  providedIn: 'root'
})
export class TaskService {

constructor(private http: HttpClient) {}

  // Get all tasks
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(TASKS_ENDPOINT);
  }

  // Add new task
  addTask(task: Task): Observable<Task> {
    return this.http.post<Task>(TASKS_ENDPOINT, task);
  }

updateTask(id: number, task: Task) {
  return this.http.put<Task>(`${TASKS_ENDPOINT}/${id}`, task);
}
   // Delete task
 deleteTask(id: string) {
  return this.http.delete(`${TASKS_ENDPOINT}/${id}?_fix=1`);
}


  // Add new user
 addUser(name: string) {
  const newUser = { id: Date.now(), name };
  return this.http.post<{ id: number; name: string }>(`http://localhost:3000/users`, newUser);
}

getUsers() {
  return this.http.get<{ id: number; name: string }[]>(`http://localhost:3000/users`);
}


}
