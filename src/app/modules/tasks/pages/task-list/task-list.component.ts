import { Component ,OnInit } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
 taskList: Task[] = [];
 filteredTasks: Task[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 5;
   paginatedTasks: Task[] = [];
  isModalOpen = false;
  showAddUser = false;
 userList: { id: number; name: string }[] = [];
 taskForm!: FormGroup;
  newUser = new FormControl('', [Validators.required]);
   isEditMode = false;      
  editTaskId: number | null = null;
  // DELETE MODAL VARIABLES
isDeleteModalOpen = false;
deleteTaskId: number | null = null;
selectedTaskName: string = "";
// TOAST VARIABLES
showToastFlag = false;
toastTitle = '';
toastMessage = '';
toastVariant: 'success' | 'error' | 'warning' | 'info' = 'success';
// TABLE VARIABLES
sortColumn: string = '';
sortDirection: 'asc' | 'desc' = 'asc';
pageSizes: number[] = [5, 10, 20, 30,40,50];
isLoading: boolean = false;

  constructor(private taskService: TaskService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadTaskList();
    this.getUsers();
    
     this.taskForm = this.fb.group({
      assignedTo: ['', Validators.required],
      status: ['Not Started', Validators.required],
      dueDate: ['', Validators.required],
      priority: ['Normal', Validators.required],
     comments: ['', [Validators.maxLength(500)]]
     
    });
  }
   // Fetch tasks from service
  loadTaskList(): void {
     this.isLoading = true;

    this.taskService.getTasks().subscribe((response: Task[]) => {
      this.taskList = response.sort((a, b) =>
      new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime()
    );
       this.isLoading = false;  
        this.filteredTasks = response;  
         this.applyPagination();
    });
  }

  
  // Search tasks
 onSearchChange(value: string): void {
  const q = value.toLowerCase();
  this.filteredTasks = this.taskList.filter(task =>
    task.priority.toLowerCase().includes(q) ||
    task.assignedTo.toLowerCase().includes(q) ||
    task.status.toLowerCase().includes(q)
  );

  this.currentPage = 1;
  this.applyPagination();
}

// trackBy function for ngFor
  trackByTaskId(index: number, task: Task): number {
    return task.id;
  }

// apply pagination
 applyPagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    this.paginatedTasks = this.filteredTasks.slice(start, end);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.applyPagination();
    }
  }
   nextPage(): void {
    const totalPages = Math.ceil(this.filteredTasks.length / this.pageSize);
    if (this.currentPage < totalPages) {
      this.currentPage++;
      this.applyPagination();
    }

  }
  refreshTasks(): void {
  this.isLoading = true;       
  this.searchTerm = '';        
  this.loadTaskList();        
}


  onPageSizeChange(): void {
  this.currentPage = 1;
  this.applyPagination();
}
 sortTable(column: string): void {
 
  if (this.sortColumn === column) {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    this.sortColumn = column;
    this.sortDirection = 'asc';
  }

  const direction = this.sortDirection === 'asc' ? 1 : -1;

  const priorityOrder: any = { high: 3, medium: 2, low: 1 };

  this.filteredTasks.sort((a: any, b: any) => {

    // sort by dueDate
    if (column === 'dueDate') {
      return (new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()) * direction;
    }

    // sort by priority
    if (column === 'priority') {
      return (priorityOrder[a.priority.toLowerCase()] - priorityOrder[b.priority.toLowerCase()]) * direction;
    }

   
    const valA = a[column]?.toString().toLowerCase() || '';
    const valB = b[column]?.toString().toLowerCase() || '';
    return valA.localeCompare(valB) * direction;
  });

  this.currentPage = 1;
  this.applyPagination();
}


 openAddTaskModal() {
    this.isModalOpen = true;
    this.isEditMode = false;
  }

  closeAddTaskModal() {
    this.isModalOpen = false;
    this.showAddUser = false;
    this.taskForm.reset({
      status: 'Not Started',
      priority: 'Normal'
    });
  }
 toggleAddUserField() {
    this.showAddUser = !this.showAddUser;
  }

addNewUser(): void {
  if (this.newUser.invalid) return;

  const value = this.newUser.value!.trim();

  this.taskService.addUser(value).subscribe(user => {

    this.userList.push(user); // ADD USER HERE

    this.taskForm.patchValue({ assignedTo: user.name });

    this.showAddUser = false;
    this.newUser.reset();
  });
}

getUsers() {
  this.taskService.getUsers().subscribe(users => {
    this.userList = users;
  });
}



  // Edit task submit
 editTask(id: number): void {
    const task = this.taskList.find(t => t.id === id);
    if (!task) return;

    this.isEditMode = true;
 this.editTaskId=  Number(task.id) ;

    this.isModalOpen = true;

    // Patch form values
    this.taskForm.patchValue({
      assignedTo: task.assignedTo,
      status: task.status,
      dueDate: task.dueDate,
      priority: task.priority,
      comments: task.comments || ''  
    });
  }
  // Submi & Update task
saveTask() {
  if (this.taskForm.invalid) {
    this.taskForm.markAllAsTouched(); 
    return;
  }

  const formValue = this.taskForm.value;

  if (this.isEditMode && this.editTaskId) {
    const updatedTask: Task = {
      ...formValue,
      id: this.editTaskId 
    };

    this.taskService.updateTask(this.editTaskId, updatedTask).subscribe(() => {
      this.closeAddTaskModal();
      this.loadTaskList();
        this.showToast('Task updated successfully!');
    });

  } else {
    const newTask: Task = {
     ...formValue,
    id: Math.floor(10 + Math.random() * 90),
    };

    this.taskService.addTask(newTask).subscribe(() => {
      this.closeAddTaskModal();
      this.loadTaskList();
        this.showToast('Task added successfully!');
    });
  }
}
// Notify user with toast
showToast(message: string, title: string = 'Success', variant: 'success' | 'error' | 'warning' | 'info' = 'success', duration = 3000) {
  this.toastMessage = message;
  this.toastTitle = title;
  this.toastVariant = variant;
  this.showToastFlag = true;

  // Auto-hide after duration
  setTimeout(() => this.showToastFlag = false, duration);
}
clearSearch(){

}
// Hide toast manually
hideToast() {
  this.showToastFlag = false;
}
// Delete a task
 
openDeleteTaskModal(task: Task) {
  console.log('Opening delete modal for task:', task);
  this.deleteTaskId = task.id;
  this.selectedTaskName = task.assignedTo;
  this.isDeleteModalOpen = true;
}

deleteTask() {
  if (!this.deleteTaskId) return;

  this.taskService.deleteTask(String(this.deleteTaskId)).subscribe(() => {
    this.closeDeleteTaskModal();
    this.loadTaskList();
  });
}
closeDeleteTaskModal() {
  this.isDeleteModalOpen = false;
  this.deleteTaskId = null;
  this.selectedTaskName = "";
}



}
