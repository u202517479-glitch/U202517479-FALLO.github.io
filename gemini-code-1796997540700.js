document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const screens = document.querySelectorAll(".screen");

  function showScreen(targetId) {
    screens.forEach((screen) => {
      screen.classList.toggle("active", screen.id === targetId);
    });

    tabButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === targetId);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      showScreen(btn.dataset.target);
    });
  });

  // Navegación rápida en Pantalla 1 y Pantalla 2
  document.getElementById("p1SearchBtn")?.addEventListener("click", () => {
    showScreen("p3");
  });

  document.getElementById("p1HomeBtn")?.addEventListener("click", () => {
    showScreen("p1");
  });

  document.getElementById("p1BottomHome")?.addEventListener("click", () => {
    showScreen("p1");
  });

  document.getElementById("p2HomeBtn")?.addEventListener("click", () => {
    showScreen("p1");
  });

  // Interacción del Chatbot (Pantalla 2)
  const chatInput = document.getElementById("chatInput");
  const sendChatBtn = document.getElementById("sendChatBtn");
  const botCol = document.getElementById("botCol");
  const userCol = document.getElementById("userCol");

  function sendMessage() {
    if (!chatInput || !botCol || !userCol) return;
    const text = chatInput.value.trim();
    if (!text) return;

    const userBubble = document.createElement("div");
    userBubble.className = "bubble user-bubble";
    userBubble.innerHTML = `<strong>Usuario:</strong><p>${escapeHtml(text)}</p>`;
    userCol.appendChild(userBubble);

    const botBubble = document.createElement("div");
    botBubble.className = "bubble";
    botBubble.innerHTML = `<strong>bobox:</strong><p>Entendido: "${escapeHtml(text)}".</p>`;
    botCol.appendChild(botBubble);

    chatInput.value = "";
    chatInput.focus();
  }

  sendChatBtn?.addEventListener("click", sendMessage);
  chatInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  });

  // Interacción de Búsqueda (Pantalla 3)
  const searchInput = document.getElementById("searchInput");
  const runSearchBtn = document.getElementById("runSearchBtn");
  const searchStatus = document.getElementById("searchStatus");

  function runSearch() {
    if (!searchInput || !searchStatus) return;
    const query = searchInput.value.trim();
    searchStatus.textContent = query
      ? `Mostrando resultados detallados para: "${query}"`
      : "Ingresa un texto para filtrar los resultados";
  }

  runSearchBtn?.addEventListener("click", runSearch);
  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      runSearch();
    }
  });

  function escapeHtml(str) {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return str.replace(/[&<>"']/g, (char) => map[char]);
  }
});