import './mocha.setup';
import { expect } from 'chai';
import { of } from 'rxjs';

import { TaskService, API_URL } from '../app/modules/tasks/services/task.service';
import { Task } from '../app/modules/tasks/models/task.model';

/**
 * Mock HttpClient with standard methods:
 * get(), post(), put(), delete()
 */
class MockHttpClient {
    mockResponse: any = null;

    get(url: string) {
        return of(this.mockResponse);
    }

    post(url: string, body: any) {
        return of(this.mockResponse);
    }

    put(url: string, body: any) {
        return of(this.mockResponse);
    }

    delete(url: string) {
        return of(this.mockResponse);
    }
}

describe('TaskService (Mocha)', () => {

    let service: TaskService;
    let httpMock: MockHttpClient;

    beforeEach(() => {
        httpMock = new MockHttpClient();
        service = new TaskService(httpMock as any);
    });

    // -----------------------------
    // GET TASKS
    // -----------------------------
    it('should fetch all tasks', (done) => {
        const mockTasks: Task[] = [
            {
                id: 1,
                assignedTo: 'John',
                status: 'Pending',
                dueDate: '2024-01-10',
                priority: 'High',
                comments: 'Test comment',
            }
        ];

        httpMock.mockResponse = mockTasks;

        service.getTasks().subscribe(res => {
            expect(res).to.be.an('array');
            expect(res.length).to.equal(1);
            expect(res[0].assignedTo).to.equal('John');
            done();
        });
    });

    // -----------------------------
    // ADD TASK
    // -----------------------------
    it('should add a new task', (done) => {
        const newTask: Task = {
            id: 2,
            assignedTo: 'Mark',
            status: 'Completed',
            dueDate: '2024-02-01',
            priority: 'Low',
            comments: 'done',
        };

        httpMock.mockResponse = newTask;

        service.addTask(newTask).subscribe(res => {
            expect(res.id).to.equal(2);
            expect(res.assignedTo).to.equal('Mark');
            done();
        });
    });

    // -----------------------------
    // UPDATE TASK
    // -----------------------------
    it('should update a task', (done) => {
        const updated: Task = {
            id: 1,
            assignedTo: 'Sam',
            status: 'In Progress',
            dueDate: '2024-02-15',
            priority: 'Medium',
            comments: 'Working...',
        };

        httpMock.mockResponse = updated;

        service.updateTask(1, updated).subscribe(res => {
            expect(res.status).to.equal('In Progress');
            expect(res.priority).to.equal('Medium');
            done();
        });
    });

    // -----------------------------
    // DELETE TASK
    // -----------------------------
    it('should delete a task', (done) => {
        httpMock.mockResponse = { success: true };

        service.deleteTask('1').subscribe(res => {
            expect(res).to.be.an('object');
            done();
        });
    });

    // -----------------------------
    // ADD USER
    // -----------------------------
    it('should add a new user', (done) => {
        httpMock.mockResponse = { id: 100, name: 'Arjun' };

        service.addUser('Arjun').subscribe(res => {
            expect(res.name).to.equal('Arjun');
            expect(res.id).to.equal(100);
            done();
        });
    });

    // -----------------------------
    // GET USERS
    // -----------------------------
    it('should get all users', (done) => {
        const users = [
            { id: 1, name: 'John' },
            { id: 2, name: 'Kim' }
        ];

        httpMock.mockResponse = users;

        service.getUsers().subscribe(res => {
            expect(res.length).to.equal(2);
            expect(res[1].name).to.equal('Kim');
            done();
        });
    });

});
