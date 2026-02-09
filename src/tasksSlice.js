import { createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: [],
  reducers: {
    addTask: (state, action) => {
      state.push({
        id: Date.now(),
        description: action.payload,
        isDone: false
      });
    },
    
    deleteTask: (state, action) => {
      return state.filter(task => task.id !== action.payload);
    },
    
    toggleTask: (state, action) => {
      const index = state.findIndex(task => task.id === action.payload);
      if (index !== -1) {
        state[index].isDone = !state[index].isDone;
      }
    },
    
    editTask: (state, action) => {
      const index = state.findIndex(task => task.id === action.payload.id);
      if (index !== -1) {
        state[index].description = action.payload.description;
      }
    }
  }
});

export const { addTask, deleteTask, toggleTask, editTask } = tasksSlice.actions;
export default tasksSlice.reducer;