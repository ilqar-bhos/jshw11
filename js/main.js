import { getUsers } from "./api.js";
import { getPosts } from "./posts.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";
import { filterUsers, sortUsers } from "./filter.js";

const state = {
  users: [],
  favs: load(KEYS.favs, []),
  postsByUser: {},
  search: "",
  favOnly: false,
  sortBy: "name",
};

const visibleUsers = () =>
  sortUsers(filterUsers(state.users, state), state.sortBy);

const render = () => renderUsers(visibleUsers(), state.favs, state.postsByUser);

document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById("favOnly").addEventListener("change", (e) => {
  state.favOnly = e.target.checked;
  render();
});

document.getElementById("sortBy").addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  render();
});

document.getElementById("list").addEventListener("click", async (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.matches(".fav")) {
    state.favs = state.favs.includes(id)
      ? state.favs.filter((f) => f !== id)
      : [...state.favs, id];
    save(KEYS.favs, state.favs);
    render();
    return;
  }

  if (e.target.matches(".user-name")) {
    if (state.postsByUser[id]) {
      delete state.postsByUser[id];
      render();
      return;
    }

    const key = `${KEYS.postsPrefix}${id}`;
    const cachedPosts = loadCache(key);
    if (cachedPosts) {
      state.postsByUser[id] = cachedPosts;
      render();
      return;
    }

    try {
      showMessage("Loading posts...");
      const posts = await getPosts(id);
      saveCache(key, posts);
      state.postsByUser[id] = posts;
      render();
    } catch (err) {
      showMessage(err.message, true);
    }
  }
});

const refreshBtn = document.getElementById("refresh");

async function loadUsers(force = false) {
  const cached = force ? null : loadCache(KEYS.users);
  if (cached) {
    state.users = cached;
    render();
    showMessage(`${cached.length} users (from cache)`);
    return;
  }

  showMessage("Loading...");
  refreshBtn.disabled = true;
  try {
    state.users = await getUsers();
    saveCache(KEYS.users, state.users);
    render();
  } catch (err) {
    showMessage(err.message, true);
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener("click", () => loadUsers(true));

loadUsers();
