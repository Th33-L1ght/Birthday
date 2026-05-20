const total = 41;
const forest = document.getElementById("forest");

// 🎁 memories (we expand later to all 41)
const memories = {
  1: {
    question: "What do I call you?",
    answer: "sister",
    reward: "🎵 A special song unlocks..."
  },
  2: {
    question: "What is your birthday number?",
    answer: "41",
    reward: "💌 A memory appears..."
  }
};

// 🦋 CREATE 41 BUTTERFLIES
for (let i = 1; i <= total; i++) {

  const img = document.createElement("img");
  img.className = "butterfly";

  // REAL BUTTERFLY
  img.src = i === 1
    ? "butterflies/b1.png"
    : createPlaceholder(i);

  // 🌌 SPIRAL POSITION
  const angle = i * 0.45;
  const radius = 15 + i * 6;

  const x = 50 + radius * Math.cos(angle);
  const y = 50 + radius * Math.sin(angle);

  img.style.left = x + "vw";
  img.style.top = y + "vh";

  // 🖱 CLICK → OPEN MEMORY SYSTEM
  img.addEventListener("click", () => openMemory(i));

  forest.appendChild(img);
}


// 💬 MEMORY SYSTEM
function openMemory(id) {

  const data = memories[id];

  if (!data) {
    alert("🦋 This butterfly is still sleeping... no memory set yet.");
    return;
  }

  const userAnswer = prompt(data.question);

  if (!userAnswer) return;

  if (userAnswer.toLowerCase().trim() === data.answer.toLowerCase()) {
    alert("✅ Correct!\n\n" + data.reward);
  } else {
    alert("❌ Not quite... try again 🦋");
  }
}


// 🎨 PLACEHOLDERS
function createPlaceholder(i) {

  const colors = ["#ff8cc8", "#ffd36e", "#8fd8ff", "#c69cff", "#7dff9b"];
  const color = colors[i % colors.length];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">
      <rect width="80" height="80" rx="18" fill="${color}"/>
      <text x="50%" y="55%" text-anchor="middle"
        font-size="26" fill="white">🦋</text>
    </svg>
  `;

  return "data:image/svg+xml;base64," + btoa(svg);
}