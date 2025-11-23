import './mocha.setup';
import { expect } from 'chai';
import { Task } from '../app/modules/tasks/models/task.model';

describe('Task Model (Mocha)', () => {

    it('should allow creating a Task instance with properties', () => {
        const task = new Task();
        
        task.id = 1;
        task.assignedTo = 'John';
        task.status = 'Pending';
        task.dueDate = '2024-01-05';
        task.priority = 'High';
        task.comments = 'Test comments';

        expect(task.id).to.equal(1);
        expect(task.assignedTo).to.equal('John');
        expect(task.status).to.equal('Pending');
        expect(task.dueDate).to.equal('2024-01-05');
        expect(task.priority).to.equal('High');
        expect(task.comments).to.equal('Test comments');
    });

});
