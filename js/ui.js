const list = document.getElementById("list");
const msg = document.getElementById("msg");

export function showMessage(text, isError = false) {
  msg.textContent = text;
  msg.style.color = isError ? "crimson" : "gray";
}

export function renderUsers(users, favs, postsByUser) {
  list.innerHTML = "";
  if (users.length === 0) return showMessage("No users found");
  showMessage(`${users.length} users`);

  for (const u of users) {
    const li = document.createElement("li");
    li.dataset.id = u.id;

    const btn = document.createElement("button");
    btn.className = "fav";
    btn.textContent = favs.includes(u.id) ? "★" : "☆";

    const nameSpan = document.createElement("span");
    nameSpan.className = "user-name";
    nameSpan.textContent = u.name;

    const infoSpan = document.createElement("span");
    infoSpan.textContent = ` - ${u.email} (${u.city})`;

    li.append(btn, nameSpan, infoSpan);

    const userPosts = postsByUser[u.id];
    if (userPosts) {
      const ul = document.createElement("ul");
      ul.className = "posts";
      for (const p of userPosts) {
        const postLi = document.createElement("li");
        postLi.textContent = p.title;
        ul.append(postLi);
      }
      li.append(ul);
    }

    list.append(li);
  }
}
