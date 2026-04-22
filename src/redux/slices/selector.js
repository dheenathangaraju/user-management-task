export const selectFilteredUsers = (state) => {
  let data = [...state.users.users];

  console.log("state.filters", state.filters);
  

  const { searchQuery, gender, company, sortBy ,ageRange} =
    state.filters;

  if (searchQuery) {
    data = data.filter(user =>
      user.name.toLowerCase().includes(searchQuery) ||
      user.company.toLowerCase().includes(searchQuery) ||
      user.email.toLowerCase().includes(searchQuery)
    );
  }

  if (gender !== "all") {
    data = data.filter((item) => (item.gender.toLowerCase() === gender.toLowerCase() || gender === '') ? true : false)
  }

  if (company !== "all") {
    data = data.filter((item) =>((item.company.toLowerCase() === company.toLowerCase() || company === '') ? true : false))
  }

  if (ageRange !== "all") {
    data = ageRange ? data.filter((item) => {

                 const [min, max] =ageRange.split("-").map(Number);
                 return item.age >= min && item.age <= max;

            }):data;
          }


console.log("sortBy......",sortBy);


  if (sortBy !== "all") {
    data = data.sort((a, b) => {
        const [key, order] = sortBy.split("-");
        let valueA = a[key];
        let valueB = b[key];
        if (typeof valueA === "string") valueA = valueA.toLowerCase();
        if (typeof valueB === "string") valueB = valueB.toLowerCase();
        if (valueA < valueB) return order === "asc" ? -1 : 1;
        if (valueA > valueB) return order === "asc" ? 1 : -1;
        return 0;
    });
  }

  return data;
};


