import { Component } from '@angular/core';
import { Todo } from '../todo';
import { TodoService } from '../todo-service';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms'
@Component({
  selector: 'app-todo-component',
  imports: [FormsModule,CommonModule],
  templateUrl: './todo-component.html',
  styleUrl: './todo-component.css',
})
export class TodoComponent {
    
  todos: any[] = [];
  searchText = '';

  showDialog = false;
  isEdit = false;

  formData: Todo = {
    title: '',
    description: '',
    dueDate: '',
    status: 'Pending'
  };

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.loadTodos();
  }

  // loadTodos() {
  //   this.todoService.getTodos().subscribe(res=> {
  //     this.todos=res
  //   });
  // }
  loadTodos() {
  this.todoService.getTodos().subscribe({
    next: (res: any) => {
      this.todos = Array.isArray(res) ? res : [];
    },
    error: () => {
      this.todos = [];
    }
  });
}

  openCreateDialog() {
    this.isEdit = false;
    this.showDialog = true;
    this.formData = {
      title: '',
      description: '',
      dueDate: '',
      status: 'Pending'
    };
  }

  openEditDialog(todo: Todo) {
    this.isEdit = true;
    this.showDialog = true;
    this.formData = { ...todo };
  }

  saveTodo() {
    if (this.isEdit && this.formData.id) {
      this.todoService.updateTodo(this.formData.id, this.formData).subscribe(() =>
        this.loadTodos()
      );
    } else {
      this.todoService.addTodo(this.formData).subscribe(() =>
        this.loadTodos()
      );
    }

    this.showDialog = false;
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodo(id).subscribe(() =>
      this.loadTodos()
    );
  }

  // get filteredTodos() {
  //   return this.todos.filter((todo:any) =>
  //     todo.title.toLowerCase().includes(this.searchText.toLowerCase())
  //   );
  // }

  get filteredTodos() {
  if (!this.todos) return [];

  return this.todos.filter((todo: any) =>
    todo.title.toLowerCase().includes(this.searchText.toLowerCase())
  );
}
}
