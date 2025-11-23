// src/app/tests/task.service.mocha.spec.ts
import { expect } from 'chai';
import 'mocha';
import { of } from 'rxjs';
import { TaskService,  } from '../modules/tasks/services/task.service';
import { Task } from '../modules/tasks/models/task.model';

class MockHttpClient {
  get(url: string) {
    if (url.includes('/users')) {
      return of([{ id: 1, name: 'Alice' }]);
    }
    return of([{ id: 1, assignedTo: 'Alice', status: 'Pending', dueDate: '', priority: '', comments: '' }]);
  }

  post(url: string, body: any) {
    return of(body);
  }

  put(url: string, body: any) {
    return of(body);
  }

  delete(url: string) {
    return of(url);
  }
}

describe('TaskService (Mocha)', () => {
  let service: TaskService;

  beforeEach(() => {
    service = new TaskService(new MockHttpClient() as any);
  });

  it('should be created', () => {
    expect(service).to.be.instanceOf(TaskService);
  });

  it('should get all tasks', (done) => {
    service.getTasks().subscribe(tasks => {
      expect(tasks).to.be.an('array').that.has.lengthOf(1);
      expect(tasks[0].assignedTo).to.equal('Alice');
      done();
    });
  });

  it('should add a task', (done) => {
    const newTask: Task = { id: 2, assignedTo: 'Bob', status: 'Done', dueDate: '', priority: '', comments: '' };
    service.addTask(newTask).subscribe(task => {
      expect(task).to.deep.equal(newTask);
      done();
    });
  });

  it('should update a task', (done) => {
    const updatedTask: Task = { id: 1, assignedTo: 'Alice', status: 'Done', dueDate: '', priority: '', comments: '' };
    service.updateTask(1, updatedTask).subscribe(task => {
      expect(task).to.deep.equal(updatedTask);
      done();
    });
  });

  it('should delete a task', (done) => {
    service.deleteTask('1').subscribe(url => {
      expect(url).to.include('1');
      done();
    });
  });

  it('should add a user', (done) => {
    service.addUser('Charlie').subscribe(user => {
      expect(user).to.have.property('name', 'Charlie');
      done();
    });
  });

  it('should get users', (done) => {
    service.getUsers().subscribe(users => {
      expect(users).to.be.an('array').that.has.lengthOf(1);
      expect(users[0].name).to.equal('Alice');
      done();
    });
  });
});
