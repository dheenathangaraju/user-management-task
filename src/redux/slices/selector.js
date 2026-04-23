export const selectFilteredUsers = (state) => {
  let data = [...state.users.users];

  const {
    searchQuery,
    gender,
    company,
    sortBy,
    ageRange,
    active,
    fruit
  } = state.filters;

  if (searchQuery) {
    data = data.filter(user =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.company.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  if (gender !== "all") {
    data = data.filter(user =>
      user.gender.toLowerCase() === gender.toLowerCase()
    );
  }

  if (company !== "all") {
    data = data.filter(user =>
      user.company.toLowerCase() === company.toLowerCase()
    );
  }

  if (ageRange) {
    const [min, max] = ageRange.split("-").map(Number);
    data = data.filter(user =>
      user.age >= min && user.age <= max
    );
  }

  if (active !== "all") {
    data = data.filter(user =>
      user.isActive.toString() === active
    );
  }

  if (fruit !== "all") {
    data = data.filter(user =>
      user.favoriteFruit.toLowerCase() === fruit.toLowerCase()
    );
  }

  if (sortBy) {
    const [key, order] = sortBy.split("-");

    data.sort((a, b) => {
      let A = a[key];
      let B = b[key];

      if (typeof A === "string") A = A.toLowerCase();
      if (typeof B === "string") B = B.toLowerCase();

      if (A < B) return order === "asc" ? -1 : 1;
      if (A > B) return order === "asc" ? 1 : -1;
      return 0;
    });
  }

  return data;
};