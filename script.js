// ===============================
// CONFIGURAÇÃO INICIAL
// ===============================

// Cores nas posições 1 → 8
const INITIAL_COLORS = [
  "#40FCFB", // 1
  "#F3F545", // 2
  "#FBB61E", // 3
  "#FBB61E", // 4
  "#E7463D", // 5
  "#F34F65", // 6
  "#F42EFE", // 7
  "#8237E7", // 8
];

// Estado atual das luzes
let currentColors = [...INITIAL_COLORS];

// Quantidade de luzes
const TOTAL_LIGHTS = 8;

// Geometria do círculo
const RADIUS = 120;
const CENTER = 150;

// ===============================
// ELEMENTOS DO DOM
// ===============================

const circle = document.getElementById("circle");
const btnClockwise = document.getElementById("btn-cw");
const btnCounterClockwise = document.getElementById("btn-ccw");
const btnReset = document.getElementById("btn-reset");

// Luzes renderizadas
const lights = [];

// ===============================
// CRIAÇÃO DAS LUZES
// ===============================

function createLights() {
  for (let i = 0; i < TOTAL_LIGHTS; i++) {
    const light = document.createElement("div");
    light.className = "light";

    // Posicionamento correto em sentido horário
    const angleDeg = -(360 / TOTAL_LIGHTS) * i - 90;
    const angleRad = angleDeg * (Math.PI / 180);

    const x = CENTER + RADIUS * Math.cos(angleRad) - 20;
    const y = CENTER + RADIUS * Math.sin(angleRad) - 20;

    light.style.left = `${x}px`;
    light.style.top = `${y}px`;

    lights.push(light);
    circle.appendChild(light);
  }
}

// ===============================
// RENDERIZAÇÃO
// ===============================

function render() {
  lights.forEach((light, index) => {
    light.style.backgroundColor = currentColors[index];
    light.style.color = currentColors[index];
  });
}

// ===============================
// CONTROLES DE ROTAÇÃO (INVERTIDOS)
// ===============================

/**
 * ⟳ Horário (invertido)
 * posição 1 → 8
 */
function rotateClockwise() {
  const first = currentColors.shift();
  currentColors.push(first);
  render();
}

/**
 * ⟲ Anti-horário (invertido)
 * posição 8 → 1
 */
function rotateCounterClockwise() {
  const last = currentColors.pop();
  currentColors.unshift(last);
  render();
}

// ===============================
// RESET
// ===============================

function resetLights() {
  currentColors = [...INITIAL_COLORS];
  render();
}

// ===============================
// EVENTOS
// ===============================

btnClockwise.addEventListener("click", rotateClockwise);
btnCounterClockwise.addEventListener("click", rotateCounterClockwise);
btnReset.addEventListener("click", resetLights);

// ===============================
// INICIALIZAÇÃO
// ===============================

createLights();
render();
