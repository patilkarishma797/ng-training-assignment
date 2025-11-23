import { Task } from './task.model';

describe('Task', () => {
  it('should create an instance', () => {
    const task = new Task();
    expect(task).toBeTruthy();
  });

  it('should have default properties', () => {
    const task = new Task();
    expect(task.id).toBeUndefined();
    expect(task.assignedTo).toBeUndefined();
    expect(task.status).toBeUndefined();
    expect(task.dueDate).toBeUndefined();
    expect(task.priority).toBeUndefined();
    expect(task.comments).toBeUndefined();
  });
});
