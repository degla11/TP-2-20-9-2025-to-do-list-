import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {
  tasks = 'type a task here';

  todos = [
    { id: 1, task: "présenter les components Angular", state: "complete" },
    { id: 2, task: "présenter les mécanismes de binding", state: "pending" },
    { id: 3, task: "Introduction aux directives Angular", state: "pending" }
  ];

  editing: number | null = null; 

  addTask() {
    const newTask = {
      id: this.todos.length + 1,
      task: this.tasks,
      state: "pending"
    };
    this.todos.push(newTask);
    this.tasks = "";
  }

  removeTask(id: number) {
    const task = this.todos.find(todo => todo.id === id);
    if (task) {
      task.state = "complete";
    }
  }

  startEdit(id: number) {
    this.editing = id;
  }

  saveEdit() {
    this.editing = null;
  }
}