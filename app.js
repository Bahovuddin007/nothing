const chats = [
  {
    id: 1,
    title: "Dasturchilar",
    status: "15 a'zo • 4 ta onlayn",
    messages: [
      { from: "incoming", text: "Assalomu alaykum, bugun deploy bormi?" },
      { from: "outgoing", text: "Ha, soat 18:00 da release qilamiz." },
      { from: "incoming", text: "Zo'r, men testlarni yakunlayman." }
    ]
  },
  {
    id: 2,
    title: "Aziza",
    status: "oxirgi marta 2 daqiqa oldin",
    messages: [
      { from: "incoming", text: "Salom 👋" },
      { from: "outgoing", text: "Salom, qanday yordam beray?" }
    ]
  },
  {
    id: 3,
    title: "UI/UX Team",
    status: "8 a'zo • 2 ta onlayn",
    messages: [
      { from: "incoming", text: "Yangi dizayn figmasini ko'rdingmi?" }
    ]
  }
];

const chatListEl = document.getElementById("chatList");
const messagesEl = document.getElementById("messages");
const chatTitleEl = document.getElementById("chatTitle");
const chatStatusEl = document.getElementById("chatStatus");
const formEl = document.getElementById("messageForm");
const messageInputEl = document.getElementById("messageInput");
const searchInputEl = document.getElementById("searchInput");

let activeChatId = chats[0].id;

function renderChatList(filtered = chats) {
  chatListEl.innerHTML = "";

  filtered.forEach((chat) => {
    const li = document.createElement("li");
    li.className = `chat-item ${chat.id === activeChatId ? "active" : ""}`;
    li.innerHTML = `<span class="title">${chat.title}</span><span class="preview">${chat.messages.at(-1)?.text ?? ""}</span>`;
    li.addEventListener("click", () => {
      activeChatId = chat.id;
      renderChatList(filtered);
      renderMessages();
    });
    chatListEl.appendChild(li);
  });
}

function renderMessages() {
  const activeChat = chats.find((chat) => chat.id === activeChatId);
  if (!activeChat) return;

  chatTitleEl.textContent = activeChat.title;
  chatStatusEl.textContent = activeChat.status;
  messagesEl.innerHTML = "";

  activeChat.messages.forEach((message) => {
    const div = document.createElement("div");
    div.className = `message ${message.from}`;
    div.textContent = message.text;
    messagesEl.appendChild(div);
  });

  messagesEl.scrollTop = messagesEl.scrollHeight;
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = messageInputEl.value.trim();
  if (!text) return;

  const activeChat = chats.find((chat) => chat.id === activeChatId);
  if (!activeChat) return;

  activeChat.messages.push({ from: "outgoing", text });
  messageInputEl.value = "";

  renderChatList();
  renderMessages();

  setTimeout(() => {
    activeChat.messages.push({
      from: "incoming",
      text: "Ajoyib! Xabarni oldim ✅"
    });
    renderChatList();
    renderMessages();
  }, 800);
});

searchInputEl.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  const filtered = chats.filter((chat) => chat.title.toLowerCase().includes(query));
  renderChatList(filtered);
});

renderChatList();
renderMessages();
