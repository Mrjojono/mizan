// Page de présentation : la balance, les trois écrans et le collier.
const byId = (id) => document.getElementById(id);

// La balance. Même règle que l'app : l'écart entre les deux montants donne l'inclinaison.
const MAX_TILT = 13;
const PIVOT = { x: 320, y: 60 };
const ARM = 208;
const BOX = { width: 640, height: 400 };
const MOST = 600000;

const francs = (amount) => `${amount.toLocaleString("fr-FR").replace(/\s/g, "\u00a0")}\u00a0F`;

function sentence(left) {
  if (left === 0) return "Tout ce qui entre ressort";
  return left > 0 ? `Il restera ${francs(left)}` : `Il manquera ${francs(-left)}`;
}

function weigh() {
  const moneyIn = Number(byId("money-in").value);
  const moneyOut = Number(byId("money-out").value);
  const tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, ((moneyOut - moneyIn) / (moneyIn + moneyOut)) * 90));
  const angle = (tilt * Math.PI) / 180;
  const x = (side) => `${((PIVOT.x + side * ARM * Math.cos(angle)) / BOX.width) * 100}%`;
  const y = (side) => `${((PIVOT.y + side * ARM * Math.sin(angle)) / BOX.height) * 100}%`;
  const size = (amount) => 0.75 + 0.5 * (amount / MOST);

  const values = {
    "--tilt": `${tilt}deg`,
    "--in-x": x(-1), "--in-y": y(-1), "--in-size": size(moneyIn),
    "--out-x": x(1), "--out-y": y(1), "--out-size": size(moneyOut),
  };
  for (const [name, value] of Object.entries(values)) byId("scale").style.setProperty(name, value);

  byId("money-in-text").textContent = francs(moneyIn);
  byId("money-out-text").textContent = francs(moneyOut);
  byId("money-in").setAttribute("aria-valuetext", francs(moneyIn));
  byId("money-out").setAttribute("aria-valuetext", francs(moneyOut));
  byId("result").textContent = sentence(moneyIn - moneyOut);
}

for (const id of ["money-in", "money-out"]) byId(id).addEventListener("input", weigh);
weigh();

// Les trois écrans : un appui change la capture dans le téléphone.
const buttons = document.querySelectorAll("[data-screen]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const other of buttons) {
      const chosen = other === button;
      other.setAttribute("aria-pressed", String(chosen));
      byId(other.dataset.screen).hidden = !chosen;
    }
    // Sur téléphone, la capture est plus bas : on l'amène à l'écran.
    const phone = byId(button.dataset.screen).parentElement;
    if (phone.getBoundingClientRect().top > window.innerHeight * 0.7) phone.scrollIntoView({ block: "center" });
  });
}

// Le collier : dix cauris posés le long du fil.
const thread = document.querySelector("#necklace path");
const COWRIES = [...Array(7).fill("cowrie"), "cowrie-back", "cowrie-back", "cowrie-gold"];
COWRIES.forEach((name, index) => {
  const length = thread.getTotalLength();
  const at = thread.getPointAtLength((length * index) / (COWRIES.length - 1));
  const cowrie = new Image();
  cowrie.src = `images/${name}.svg`;
  cowrie.alt = "";
  cowrie.style.left = `${(at.x / 560) * 100}%`;
  cowrie.style.top = `${(at.y / 270) * 100}%`;
  cowrie.style.transform = `translate(-50%, -50%) rotate(${(0.5 - index / (COWRIES.length - 1)) * 70}deg)`;
  byId("necklace").append(cowrie);
});
