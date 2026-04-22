// import { createSlice } from '@reduxjs/toolkit';
// import { fetchUsers } from './userSlice';
// import { useDispatch,useSelector } from 'react-redux';


// console.log('fetchUsers................',fetchUsers);
// // const dispatch = useDispatch();

// // useEffect(() => {
// //         // dispatch(fetchUsers());

// // console.log(dispatch(fetchUsers()));

// //     }, []);

// // function handle(){
// //    const { users, loading } = useSelector(
// //         (state) => state.users
// //     );

// //     console.log("users.....",users);
// // }

    

// const initialState = {
//   // allUsers: [],
//   // filteredUsers: [],
//   users:[],
//   searchQuery: '',
//   sortBy: 'none',
//   gender: 'all',
//   company: 'all',
//   fruit: 'all',
// };

// const filterSlice = createSlice({


//   name: 'filters',
//   initialState,
//   reducers: {


//     setSearch: (state, action) => { state.allUsers = action.payload ;
//       state.filteredUsers = action.payload 
//     },

//     filterUsers: (state, action) => {
//       const term = action.payload.toLowerCase();
//       state.searchQuery = term;
      
//       state.filteredUsers = state.allUsers.filter((user) => {
//         return (
//           user.name.toLowerCase().includes(term) ||
//           user.company.toLowerCase().includes(term) ||
//           user.email.toLowerCase().includes(term)
//         );
//       });
//     },

//     setSort: (state, action) => { state.sortBy = action.payload || "name" },


//     setFilter(state, action) {
//       const { key, value } = action.payload || {};
//       if (key in state && key !== 'search' && key !== 'sortBy') {
//         state[key] = value || "all";
//       }
//     },

//     resetFilters: (state) => {
//       return initialState;
//     },
//   },
// });

// export const { setSearch,filterUsers,setSort, setFilter, resetFilters } = filterSlice.actions;
// export default filterSlice.reducer;




import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchQuery: '',
  sortBy: 'none',
  gender: 'all',
  company: 'all',
  fruit: 'all'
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
      state[key] = value;
    },

    resetFilters: () => initialState
  }
});

export const {
  setSearch,
  setSort,
  setFilter,
  resetFilters
} = filterSlice.actions;

export default filterSlice.reducer;