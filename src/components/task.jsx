import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, toggleTask, editTask } from '../tasksSlice';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleEdit = () => {
    if (editDescription.trim()) {
      dispatch(editTask({
        id: task.id,
        description: editDescription.trim()
      }));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditDescription(task.description);
  };

  return (
    <div className={`task-card ${task.isDone ? 'task-done' : ''}`}>
      <div className="task-content">
        {isEditing ? (
          <div className="edit-form">
            <input
              type="text"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="edit-input"
              autoFocus
            />
            <div className="edit-actions">
              <button onClick={handleEdit} className="btn save-btn">
                Save
              </button>
              <button onClick={handleCancel} className="btn cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="task-info">
              <span className="task-description">{task.description}</span>
              <span className="task-status">
                {task.isDone ? '✅ Done' : '⏳ Pending'}
              </span>
            </div>
            
            <div className="task-actions">
              <button
                onClick={() => dispatch(toggleTask(task.id))}
                className={`btn ${task.isDone ? 'undo-btn' : 'complete-btn'}`}
              >
                {task.isDone ? 'Undo' : 'Complete'}
              </button>
              
              <button
                onClick={() => setIsEditing(true)}
                className="btn edit-btn"
              >
                Edit
              </button>
              
              <button
                onClick={() => dispatch(deleteTask(task.id))}
                className="btn delete-btn"
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Task;