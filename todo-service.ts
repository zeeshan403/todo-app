import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Todo } from './todo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private apiUrl = 'http://localhost:3000/todos';

  constructor(private http: HttpClient) {}

  getTodos() {
    return this.http.get(this.apiUrl);
  }

  addTodo(data: Todo) {
    return this.http.post(this.apiUrl, data);
  }

  updateTodo(id: number, data: Todo) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteTodo(id: number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
