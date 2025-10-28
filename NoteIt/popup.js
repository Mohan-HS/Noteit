let items = [];
const board = document.getElementById("board");
const emptyMsg = document.getElementById("emptyMsg");

function renderBoard() {
  board.innerHTML = "";
  if (!items.length) emptyMsg.style.display = ""; else emptyMsg.style.display = "none";
  items.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <div class="title" title="${item.title||''}">${item.title}</div>
      <button class="delete-btn" title="Remove" tabindex="0">&times;</button>
    `;
    // Click anywhere on card (except delete) to open the link
    div.onclick = (e) => {
      if (!e.target.classList.contains('delete-btn')) {
        chrome.tabs.create({ url: item.url });
      }
    };
    // Delete button action
    div.querySelector('.delete-btn').onclick = (e) => {
      e.stopPropagation();
      items.splice(idx, 1);
      chrome.storage.local.set({noteit_items: items});
      renderBoard();
    };
    board.appendChild(div);
  });
}
document.getElementById("addForm").onsubmit = function(e) {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const url = document.getElementById("url").value.trim();
  if (!title || !url) return;
  items.unshift({title, url});
  chrome.storage.local.set({noteit_items: items});
  renderBoard();
  this.reset();
};
chrome.storage.local.get(['noteit_items'], res => {
  items = res.noteit_items || [];
  renderBoard();
});
