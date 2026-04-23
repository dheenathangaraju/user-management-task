import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:3001/users';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const res = await axios.get(API_URL);
  return res.data;
});

export const addUserAsync = createAsyncThunk('users/addUser', async (newUser) => {
  const res = await axios.post(API_URL, newUser);
  return res.data;
});

export const updateUserAsync = createAsyncThunk('users/updateUser', async (updatedUser) => {
  const res = await axios.put(`${API_URL}/${updatedUser.id}`, updatedUser);
  return res.data;
});

export const deleteUserAsync = createAsyncThunk('users/deleteUser', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const userSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(addUserAsync.fulfilled, (state, action) => {
        state.users.push(action.payload);
      })
      .addCase(updateUserAsync.fulfilled, (state, action) => {
        const index = state.users.findIndex(
          u => u.id === action.payload.id
        );
        if (index !== -1) state.users[index] = action.payload;
      })
      .addCase(deleteUserAsync.fulfilled, (state, action) => {
        state.users = state.users.filter(
          u => u.id !== action.payload
        );
      });
  }
});

export default userSlice.reducer;