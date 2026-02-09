import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../tasksSlice';

const AddTask = () => {
  const dispatch = useDispatch();
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (description.trim()) {
      dispatch(addTask(description.trim()));
      setDescription('');
    }
  };

  return (
    <div className="add-task-section">
      <h2>➕ Add New Task</h2>
      
      <form onSubmit={handleSubmit} className="add-task-form">
        <div className="form-group">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What needs to be done?"
            className="task-input"
            required
          />
        </div>
        
        <button type="submit" className="btn add-btn">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;