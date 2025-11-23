import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TaskService, API_URL } from './task.service';
import { Task } from '../models/task.model';

describe('TaskService', () => {

  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TaskService]
    });

    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensures no open requests
  });

  // --------------------------------------------
  // GET TASKS
  // --------------------------------------------
  it('should GET all tasks', () => {

    const mockTasks: Task[] = [
      {
        id: 1,
        assignedTo: 'Amit',
        status: 'Not Started',
        dueDate: '2025-02-01',
        priority: 'High',
        comments: 'test'
      }
    ];

    service.getTasks().subscribe(tasks => {
      expect(tasks.length).toBe(1);
      expect(tasks[0].assignedTo).toBe('Amit');
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');

    req.flush(mockTasks);
  });

  // --------------------------------------------
  // ADD TASK
  // --------------------------------------------
  it('should POST a new task', () => {

    const newTask: Task = {
      id: 99,
      assignedTo: 'John',
      status: 'In Progress',
      dueDate: '2025-01-01',
      priority: 'Normal',
      comments: 'Testing'
    };

    service.addTask(newTask).subscribe(task => {
      expect(task.assignedTo).toBe('John');
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newTask);

   req.flush({ ...newTask, id: 99 });

  });

  // --------------------------------------------
  // UPDATE TASK
  // --------------------------------------------
  it('should UPDATE a task', () => {

    const updated: Task = {
      id: 5,
      assignedTo: 'Karishma',
      status: 'Completed',
      dueDate: '2025-01-15',
      priority: 'High',
      comments: 'done'
    };

    service.updateTask(5, updated).subscribe(task => {
      expect(task.status).toBe('Completed');
    });

    const req = httpMock.expectOne(`${API_URL}/5`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updated);

    req.flush(updated);
  });

  // --------------------------------------------
  // DELETE TASK
  // --------------------------------------------
  it('should DELETE a task', () => {

    service.deleteTask('15').subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne(`${API_URL}/15?_fix=1`);
    expect(req.request.method).toBe('DELETE');

    req.flush({ success: true });
  });

  // --------------------------------------------
  // GET USERS
  // --------------------------------------------
  it('should GET all users', () => {

    const mockUsers = [
      { id: 1, name: 'Ravi' },
      { id: 2, name: 'Neha' }
    ];

    service.getUsers().subscribe(users => {
      expect(users.length).toBe(2);
      expect(users[0].name).toBe('Ravi');
    });

    const req = httpMock.expectOne('http://localhost:3000/users');
    expect(req.request.method).toBe('GET');

    req.flush(mockUsers);
  });

  // --------------------------------------------
  // ADD USER
  // --------------------------------------------
  it('should POST a new user', () => {

    const newUserName = 'Sagar';

    service.addUser(newUserName).subscribe(user => {
      expect(user.name).toBe('Sagar');
    });

    const req = httpMock.expectOne('http://localhost:3000/users');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.name).toBe('Sagar');

    req.flush({ id: 999, name: 'Sagar' });
  });

});
