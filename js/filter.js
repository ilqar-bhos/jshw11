export function filterUsers(users, options = {}) {
  const { search = "", favOnly = false, favs = [] } = options;
  if (!Array.isArray(users)) {
    throw new TypeError("users must be an array");
  }
  const q = search.trim().toLowerCase();
  return users
    .filter((u) => u.name.toLowerCase().includes(q))
    .filter((u) => !favOnly || favs.includes(u.id));
}

export function sortUsers(users, sortBy = "name") {
  if (!Array.isArray(users)) {
    throw new TypeError("users must be an array");
  }
  const key = sortBy === "city" ? "city" : "name";
  return users.slice().sort((a, b) => a[key].localeCompare(b[key]));
}
