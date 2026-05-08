const API = "http://localhost:3000";
const GOAL = 50000;

async function loadData() {
  const res = await fetch(`${API}/count`);
  const data = await res.json();

  const count = data.count;

  document.getElementById("count").innerText =
    count + " people have signed";

  // Progress bar
  const percent = Math.min((count / GOAL) * 100, 100);
  document.getElementById("progress").style.width =
    percent + "%";

  // Fake recent supporters (for now)
  const list = document.getElementById("recentList");
  list.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const li = document.createElement("li");
    li.innerText = "Fan #" + Math.floor(Math.random() * 10000);
    list.appendChild(li);
  }
}

loadData();

document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  const res = await fetch(`${API}/sign`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  });

  const data = await res.json();

  document.getElementById("message").innerText =
    data.message || data.error;

  loadData();
});

// SHARE
const text = encodeURIComponent(
  "Sign this petition to keep Mbappé at Real Madrid!"
);
const url = encodeURIComponent(window.location.href);

document.getElementById("whatsapp").href =
  `https://wa.me/?text=${text}%20${url}`;

document.getElementById("twitter").href =
  `https://twitter.com/intent/tweet?text=${text}&url=${url}`;