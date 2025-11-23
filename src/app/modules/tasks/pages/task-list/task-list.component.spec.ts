import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListComponent } from './task-list.component';
import { TaskService } from '../../services/task.service';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { Task } from '../../models/task.model';

describe('TaskListComponent', () => {

  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;
  let taskServiceSpy: jasmine.SpyObj<TaskService>;

  const mockTasks: Task[] = [
    {
      id: 1,
      assignedTo: 'Amit',
      status: 'Not Started',
      dueDate: '2025-02-01',
      priority: 'High',
      comments: 'test'
    },
    {
      id: 2,
      assignedTo: 'Neha',
      status: 'Completed',
      dueDate: '2025-03-10',
      priority: 'Low',
      comments: ''
    }
  ];

  const mockUsers = [{ id: 1, name: 'User1' }];

  beforeEach(async () => {
    taskServiceSpy = jasmine.createSpyObj('TaskService', [
      'getTasks',
      'addTask',
      'updateTask',
      'deleteTask',
      'getUsers',
      'addUser'
    ]);

    await TestBed.configureTestingModule({
      declarations: [TaskListComponent],
      imports: [ReactiveFormsModule, FormsModule],
      providers: [
        { provide: TaskService, useValue: taskServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;

    // Mock API returns
    taskServiceSpy.getTasks.and.returnValue(of(mockTasks));
    taskServiceSpy.getUsers.and.returnValue(of(mockUsers));

    fixture.detectChanges();
  });

  // ------------------------------------------
  // BASIC COMPONENT TEST
  // ------------------------------------------
  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  // ------------------------------------------
  // LOAD TASKS
  // ------------------------------------------
  it('should load task list on init', () => {
    expect(taskServiceSpy.getTasks).toHaveBeenCalled();
    expect(component.taskList.length).toBe(2);
  });

  // ------------------------------------------
  // SEARCH TEST
  // ------------------------------------------
  it('should filter tasks on search', () => {
    component.taskList = mockTasks;

    component.onSearchChange('amit');
    expect(component.filteredTasks.length).toBe(1);
    expect(component.filteredTasks[0].assignedTo).toBe('Amit');
  });

  // ------------------------------------------
  // SORTING TEST
  // ------------------------------------------
  it('should sort tasks by assignedTo', () => {
    component.filteredTasks = [...mockTasks];
    component.sortTable('assignedTo');
    expect(component.filteredTasks[0].assignedTo).toBe('Amit');

    component.sortTable('assignedTo'); // reverse
    expect(component.filteredTasks[0].assignedTo).toBe('Neha');
  });

  // ------------------------------------------
  // PAGINATION TEST
  // ------------------------------------------
  it('should apply pagination', () => {
    component.filteredTasks = mockTasks;
    component.pageSize = 1;
    component.currentPage = 1;

    component.applyPagination();

    expect(component.paginatedTasks.length).toBe(1);
    expect(component.paginatedTasks[0].id).toBe(1);
  });

  it('should go to next page', () => {
    component.filteredTasks = mockTasks;
    component.pageSize = 1;

    component.currentPage = 1;
    component.nextPage();

    expect(component.currentPage).toBe(2);
  });

  it('should go to previous page', () => {
    component.currentPage = 2;
    component.previousPage();

    expect(component.currentPage).toBe(1);
  });

  // ------------------------------------------
  // MODAL OPEN/CLOSE
  // ------------------------------------------
  it('should open add task modal', () => {
    component.openAddTaskModal();
    expect(component.isModalOpen).toBeTrue();
    expect(component.isEditMode).toBeFalse();
  });

  it('should close add task modal', () => {
    component.closeAddTaskModal();
    expect(component.isModalOpen).toBeFalse();
  });

  // ------------------------------------------
  // ADD NEW USER
  // ------------------------------------------
  it('should add a new user', () => {
    taskServiceSpy.addUser.and.returnValue(of({ id: 2, name: 'NewUser' }));

    component.newUser.setValue('NewUser');
    component.addNewUser();

    expect(taskServiceSpy.addUser).toHaveBeenCalled();
    expect(component.userList.some(u => u.name === 'NewUser')).toBeTrue();
  });

  // ------------------------------------------
  // DELETE TASK MODAL
  // ------------------------------------------
  it('should open delete task modal', () => {
    const task = mockTasks[0];
    component.openDeleteTaskModal(task);

    expect(component.deleteTaskId).toBe(task.id);
    expect(component.isDeleteModalOpen).toBeTrue();
  });

  it('should delete task', () => {
    // deleteTask may return Task or boolean depending on service
    const deletedTask: Task = mockTasks[0];
    taskServiceSpy.deleteTask.and.returnValue(of(deletedTask));
    taskServiceSpy.getTasks.and.returnValue(of(mockTasks));

    component.deleteTaskId = 1;
    component.deleteTask();

    expect(taskServiceSpy.deleteTask).toHaveBeenCalledWith('1');
  });

  // ------------------------------------------
  // EDIT TASK
  // ------------------------------------------
  it('should edit task', () => {
    component.editTask(1);

    expect(component.isEditMode).toBeTrue();
    expect(component.isModalOpen).toBeTrue();
    expect(component.taskForm.value.assignedTo).toBe('Amit');
  });

  // ------------------------------------------
  // SAVE TASK (ADD)
  // ------------------------------------------
  it('should save new task', () => {
    const newTask: Task = {
      id: 3,
      assignedTo: 'Test',
      priority: 'High',
      status: 'Not Started',
      dueDate: '2025-01-01',
      comments: 'demo'
    };
    taskServiceSpy.addTask.and.returnValue(of(newTask));

    component.isEditMode = false;
    component.taskForm.setValue({
      assignedTo: 'Test',
      priority: 'High',
      status: 'Not Started',
      dueDate: '2025-01-01',
      comments: 'demo'
    });

    component.saveTask();
    expect(taskServiceSpy.addTask).toHaveBeenCalled();
  });

  // ------------------------------------------
  // SAVE TASK (UPDATE)
  // ------------------------------------------
  it('should update existing task', () => {
    const updatedTask: Task = {
      id: 1,
      assignedTo: 'Updated',
      priority: 'Low',
      status: 'In Progress',
      dueDate: '2025-01-02',
      comments: 'changed'
    };
    taskServiceSpy.updateTask.and.returnValue(of(updatedTask));

    component.isEditMode = true;
    component.editTaskId = 1;

    component.taskForm.setValue({
      assignedTo: 'Updated',
      priority: 'Low',
      status: 'In Progress',
      dueDate: '2025-01-02',
      comments: 'changed'
    });

    component.saveTask();
    expect(taskServiceSpy.updateTask).toHaveBeenCalledWith(1, jasmine.any(Object));
  });

});
