const dailyMessage = "O caráter é uma beleza que não depende do olhar de ninguém: revela-se nas escolhas que fazemos quando ninguém está vendo.";
const STORAGE_KEYS = { favorites: "iwa_favorites_v1", note: "iwa_note_v1" };

const getFavorites = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites)) || []; }
  catch { return []; }
};
const setFavorites = (items) => localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(items));

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function renderFavorites() {
  const favorites = getFavorites();
  document.getElementById("favoriteCount").textContent = favorites.length;
  const list = document.getElementById("favoritesList");
  list.innerHTML = "";
  if (!favorites.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Suas reflexões favoritas aparecerão aqui. Guarde uma mensagem para começar.";
    list.appendChild(empty);
    return;
  }
  favorites.forEach((quote, index) => {
    const item = document.createElement("article");
    item.className = "favorite-item";
    const text = document.createElement("p");
    text.textContent = `“${quote}”`;
    const remove = document.createElement("button");
    remove.textContent = "Remover dos favoritos";
    remove.addEventListener("click", () => {
      const updated = getFavorites().filter((_, i) => i !== index);
      setFavorites(updated);
      renderFavorites();
      showToast("Reflexão removida.");
    });
    item.append(text, remove);
    list.appendChild(item);
  });
}

document.getElementById("saveDaily").addEventListener("click", () => {
  const favorites = getFavorites();
  if (favorites.includes(dailyMessage)) return showToast("Esta reflexão já está nos seus favoritos.");
  favorites.unshift(dailyMessage);
  setFavorites(favorites);
  renderFavorites();
  showToast("Reflexão guardada com carinho.");
});

document.getElementById("shareDaily").addEventListener("click", async () => {
  const shareData = { title: "IWÁ — A beleza de ser", text: dailyMessage };
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${dailyMessage}\n\nIWÁ — A beleza de ser`);
      showToast("Mensagem copiada para compartilhar.");
    } else showToast("Seu navegador não permite compartilhar diretamente.");
  } catch (error) {
    if (error.name !== "AbortError") showToast("Não foi possível compartilhar agora.");
  }
});

const noteInput = document.getElementById("reflectionInput");
noteInput.value = localStorage.getItem(STORAGE_KEYS.note) || "";
document.getElementById("saveNote").addEventListener("click", () => {
  localStorage.setItem(STORAGE_KEYS.note, noteInput.value);
  document.getElementById("noteStatus").textContent = "Sua reflexão foi salva neste dispositivo.";
  showToast("Anotação salva.");
});

const now = new Date();
document.getElementById("todayDate").textContent = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" }).format(now);
document.getElementById("year").textContent = now.getFullYear();
renderFavorites();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
