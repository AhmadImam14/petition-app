const API = "https://petition-app-4xht.onrender.com";
const GOAL = 50000;

async function loadData() {

  const res = await fetch(`${API}/count`);
  const data = await res.json();

  const count = data.count;

  document.getElementById("count").innerText =
    count + " supporters";

  document.getElementById("floatingCount").innerText = count;

  const percent = Math.min((count / GOAL) * 100, 100);

  document.getElementById("progress").style.width =
    percent + "%";

  // LIVE SUPPORTER FEED
  const list = document.getElementById("recentList");

  list.innerHTML = "";

  const supporters = [
    "Madrid fan from Spain 🇪🇸",
    "Football fan from Nigeria 🇳🇬",
    "Supporter from France 🇫🇷",
    "Fan from Brazil 🇧🇷",
    "Madridista from Morocco 🇲🇦"
  ];

  supporters.forEach(name => {
    const li = document.createElement("li");
    li.innerText = name;
    list.appendChild(li);
  });
}

loadData();

// FORM SUBMIT
const form = document.getElementById("form");

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  const res = await fetch(`${API}/sign`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email })
  });

  const data = await res.json();

  document.getElementById("message").innerText =
    data.message || data.error;

  loadData();

  form.reset();
});

// SHARE LINKS
const text = encodeURIComponent(
  "Sign this petition to keep Mbappé at Real Madrid!"
);

const url = encodeURIComponent(window.location.href);

document.getElementById("whatsapp").href =
  `https://wa.me/?text=${text}%20${url}`;

document.getElementById("twitter").href =
  `https://twitter.com/intent/tweet?text=${text}&url=${url}`;