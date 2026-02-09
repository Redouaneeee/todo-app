import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Task from './task';

const ListTask = () => {
  const tasks = useSelector((state) => state.tasks);
  const [filter, setFilter] = useState('all'); 

  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'not-done') return !task.isDone;
    return true; 
  });

  const doneCount = tasks.filter(task => task.isDone).length;
  const pendingCount = tasks.length - doneCount;

  return (
    <div className="list-task-section">
      <div className="task-header">
        <h2>📝 Tasks List</h2>
        
        <div className="task-stats">
          <span className="stat total">Total: {tasks.length}</span>
          <span className="stat done">Done: {doneCount}</span>
          <span className="stat pending">Pending: {pendingCount}</span>
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-buttons">
          <button
            onClick={() => setFilter('all')}
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          >
            All Tasks
          </button>
          <button
            onClick={() => setFilter('done')}
            className={`filter-btn ${filter === 'done' ? 'active' : ''}`}
          >
            Done Only
          </button>
          <button
            onClick={() => setFilter('not-done')}
            className={`filter-btn ${filter === 'not-done' ? 'active' : ''}`}
          >
            Pending Only
          </button>
        </div>
        
        <div className="current-filter">
          Showing: <span className="filter-text">
            {filter === 'all' ? 'All Tasks' : 
             filter === 'done' ? 'Completed Tasks' : 'Pending Tasks'}
          </span>
        </div>
      </div>

      <div className="tasks-list">
        {filteredTasks.length === 0 ? (
          <div className="no-tasks">
            <p>
              {tasks.length === 0 
                ? 'No tasks yet. Add your first task above!' 
                : `No ${filter === 'all' ? '' : filter === 'done' ? 'completed' : 'pending'} tasks found.`}
            </p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <Task key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
};

export default ListTask;