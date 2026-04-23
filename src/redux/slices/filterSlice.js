import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchQuery: '',
  sortBy: '',
  gender: 'all',
  company: 'all',
  fruit: 'all',
  active: 'all',
  ageRange: ''
};

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {

    setSearch: (state, action) => {
      state.searchQuery = action.payload;
    },

    setSort: (state, action) => {
      state.sortBy = action.payload;
    },

    setFilter: (state, action) => {
      const { key, value } = action.payload;
      state[key] = value || 'all';
    },

    resetFilters: () => initialState
  }
});

export const { setSearch, setSort, setFilter, resetFilters } = filterSlice.actions;
export default filterSlice.reducer;