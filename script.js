const levels = [
    {
        tag: "Misión 1 • Variables y Anclaje",
        title: "Evita que el bloque caiga al vacío",
        desc: "Primero guarda el bloque en una variable 'local part' y luego activa 'part.Anchored = true'.",
        hint: "Orden correcto:\n1. local part = workspace.MiBloque\n2. part.Anchored = true",
        chips: [
            "part.Anchored = true",
            "local part = workspace.MiBloque",
            "part.Anchored = false"
        ],
        solution: [
            "local part = workspace.MiBloque",
            "part.Anchored = true"
        ],
        explanation: "En Luau siempre declaramos primero la variable con 'local' para referirnos al objeto y después modificamos sus propiedades.",
        applyVisual: (el, status) => {
            el.style.background = "#00a2ff";
            status.textContent = "Anchored: true | Transparency: 0";
        }
    },
    {
        tag: "Misión 2 • Apariencia y Material",
        title: "Crea un bloque de Neón brillante",
        desc: "Declara la variable, cambia el material a Neon y pon su color en rojo brillante ('Really red').",
        hint: "Orden:\n1. local part = workspace.MiBloque\n2. part.Material = Enum.Material.Neon\n3. part.BrickColor = BrickColor.new('Really red')",
        chips: [
            "part.BrickColor = BrickColor.new('Really red')",
            "local part = workspace.MiBloque",
            "part.Material = Enum.Material.Neon",
            "part.Transparency = 1"
        ],
        solution: [
            "local part = workspace.MiBloque",
            "part.Material = Enum.Material.Neon",
            "part.BrickColor = BrickColor.new('Really red')"
        ],
        explanation: "Usamos Enum.Material.Neon para darle brillo y BrickColor.new() para asignar colores oficiales de Roblox.",
        applyVisual: (el, status) => {
            el.style.background = "#ff2a55";
            el.style.color = "#ff2a55";
            el.classList.add("part-neon");
            status.textContent = "Material: Neon | Color: Really red";
        }
    },
    {
        tag: "Misión 3 • Transparencia",
        title: "Haz un puente fantasma semitransparente",
        desc: "Declara la variable 'part', ánclalo y cambia su transparencia a 0.6.",
        hint: "Orden:\n1. local part = workspace.MiBloque\n2. part.Anchored = true\n3. part.Transparency = 0.6",
        chips: [
            "part.Transparency = 0.6",
            "part.Anchored = true",
            "local part = workspace.MiBloque",
            "part.CanCollide = false"
        ],
        solution: [
            "local part = workspace.MiBloque",
            "part.Anchored = true",
            "part.Transparency = 0.6"
        ],
        explanation: "Transparency va de 0 (totalmente visible) a 1 (invisible). Con 0.6 logramos el efecto fantasma.",
        applyVisual: (el, status) => {
            el.style.background = "#38bdf8";
            el.style.opacity = "0.4";
            status.textContent = "Anchored: true | Transparency: 0.6";
        }
    },
    {
        tag: "Misión 4 • Consola Output",
        title: "Imprime un mensaje en el Output",
        desc: "Usa la función print() para saludar al jugador en la consola de Roblox Studio.",
        hint: "Selecciona:\nprint('¡Bienvenido a mi Obby!')",
        chips: [
            "console.log('Hola')",
            "print('¡Bienvenido a mi Obby!')",
            "echo 'Hola'"
        ],
        solution: [
            "print('¡Bienvenido a mi Obby!')"
        ],
        explanation: "La función print() es fundamental en Luau para comprobar si nuestro código está funcionando correctamente.",
        applyVisual: (el, status) => {
            el.style.background = "#22c55e";
            status.textContent = "Output: ¡Bienvenido a mi Obby!";
        }
    },
    {
        tag: "Misión 5 • Ciclos Infinitos",
        title: "Haz que el bloque gire sin parar",
        desc: "Arma un ciclo 'while true do' con 'task.wait(0.1)' adentro y ciérralo con 'end'.",
        hint: "Orden:\n1. while true do\n2.     task.wait(0.1)\n3.     part.CFrame *= CFrame.Angles(0, 0.1, 0)\n4. end",
        chips: [
            "    part.CFrame *= CFrame.Angles(0, 0.1, 0)",
            "end",
            "while true do",
            "    task.wait(0.1)"
        ],
        solution: [
            "while true do",
            "    task.wait(0.1)",
            "    part.CFrame *= CFrame.Angles(0, 0.1, 0)",
            "end"
        ],
        explanation: "Todo ciclo 'while true do' necesita 'task.wait()' para no congelar el juego y siempre debe cerrarse con 'end'.",
        applyVisual: (el, status) => {
            el.style.background = "#a855f7";
            el.classList.add("part-spin");
            status.textContent = "Loop activo: Rotando con CFrame";
        }
    },
    {
        tag: "Misión 6 • Eventos Touched",
        title: "Detecta cuando un jugador toca el bloque",
        desc: "Conecta el evento 'Touched' a una función, imprime un aviso y cierra con 'end)'.",
        hint: "Orden:\n1. part.Touched:Connect(function(hit)\n2.     print('¡Alguien tocó el bloque!')\n3. end)",
        chips: [
            "    print('¡Alguien tocó el bloque!')",
            "end)",
            "part.Touched:Connect(function(hit)",
            "if hit then"
        ],
        solution: [
            "part.Touched:Connect(function(hit)",
            "    print('¡Alguien tocó el bloque!')",
            "end)"
        ],
        explanation: "Los eventos como :Connect(function(hit)) permiten que tu juego reaccione cuando el jugador interactúa con el mundo.",
        applyVisual: (el, status) => {
            el.style.background = "#eab308";
            el.style.color = "#eab308";
            el.classList.add("part-neon");
            status.textContent = "Evento Touched conectado correctamente";
        }
    }
];
let currentIdx = 0;
let xp = 0;
let selectedLines = [];

const levelDisplay = document.getElementById("level-display");
const xpDisplay = document.getElementById("xp-display");
const missionTag = document.getElementById("mission-tag");
const missionTitle = document.getElementById("mission-title");
const missionDesc = document.getElementById("mission-desc");
const robloxPart = document.getElementById("roblox-part");
const partStatus = document.getElementById("part-status");
const outputConsole = document.getElementById("output-console");
const codeBank = document.getElementById("code-bank");
const scriptArea = document.getElementById("script-area");

const clearBtn = document.getElementById("clear-btn");
const runBtn = document.getElementById("run-btn");
const hintBtn = document.getElementById("hint-btn");
const winModal = document.getElementById("win-modal");
const winExplanation = document.getElementById("win-explanation");
const nextBtn = document.getElementById("next-btn");

function loadMission(idx) {
    currentIdx = idx;
    const m = levels[idx];
    selectedLines = [];

    levelDisplay.textContent = idx + 1;
    missionTag.textContent = m.tag;
    missionTitle.textContent = m.title;
    missionDesc.textContent = m.desc;

    robloxPart.className = "roblox-part";
    robloxPart.style = "";
    partStatus.textContent = "Anchored: false | Transparency: 0";
    logOutput("> Output: Listo para ejecutar tu script...", false);
    winModal.classList.add("hidden");

    codeBank.innerHTML = "";
    m.chips.forEach(lineText => {
        const btn = document.createElement("button");
        btn.className = "code-chip";
        btn.textContent = `+  ${lineText}`;
        btn.addEventListener("click", () => {
            selectedLines.push(lineText);
            renderScriptArea();
        });
        codeBank.appendChild(btn);
    });

    renderScriptArea();
}

function renderScriptArea() {
    scriptArea.innerHTML = "";

    if (selectedLines.length === 0) {
        scriptArea.innerHTML = `<div class="empty-msg">Haz clic en las piezas de arriba para agregarlas aquí...</div>`;
        return;
    }

    selectedLines.forEach((line, index) => {
        const row = document.createElement("div");
        row.className = "script-line";
        row.innerHTML = `
            <div><span class="line-num">${index + 1}</span>${line}</div>
            <button class="remove-line" title="Quitar línea">✖</button>
        `;
        row.querySelector(".remove-line").addEventListener("click", () => {
            selectedLines.splice(index, 1);
            renderScriptArea();
        });
        scriptArea.appendChild(row);
    });
}

function logOutput(msg, isError) {
    outputConsole.textContent = msg;
    outputConsole.className = isError ? "output-console output-error" : "output-console";
}

runBtn.addEventListener("click", () => {
    const m = levels[currentIdx];

    if (selectedLines.length === 0) {
        logOutput("> Error: El script está vacío. Agrega líneas de código primero.", true);
        return;
    }

    const isCorrect =
        selectedLines.length === m.solution.length &&
        selectedLines.every((val, i) => val === m.solution[i]);

    if (isCorrect) {
        m.applyVisual(robloxPart, partStatus);
        xp += 100;
        xpDisplay.textContent = xp;
        logOutput("> ✅ ¡Ejecución exitosa! Código Luau válido.", false);

        setTimeout(() => {
            winExplanation.textContent = m.explanation;
            nextBtn.textContent = currentIdx < levels.length - 1 ? "Siguiente Misión ➔" : "🏆 Reiniciar Curso";
            winModal.classList.remove("hidden");
        }, 900);
    } else {
        if (currentIdx === 0 && !selectedLines.includes("part.Anchored = true")) {
            robloxPart.classList.add("part-fall");
            setTimeout(() => robloxPart.classList.remove("part-fall"), 1200);
        }
        logOutput("> ❌ Syntax/Logic Error: Revisa el orden o las líneas seleccionadas.", true);
    }
});

clearBtn.addEventListener("click", () => {
    selectedLines = [];
    renderScriptArea();
    logOutput("> Script limpiado.", false);
});

hintBtn.addEventListener("click", () => {
    alert("💡 Pista:\n\n" + levels[currentIdx].hint);
});

nextBtn.addEventListener("click", () => {
    if (currentIdx < levels.length - 1) {
        loadMission(currentIdx + 1);
    } else {
        xp = 0;
        xpDisplay.textContent = 0;
        loadMission(0);
    }
});

loadMission(0);
