// 1. Intro Terminal Logic
const terminal = document.getElementById('terminal');
const introLines = [
    "> CONNECTING TO NETWORK...",
    "> ACCESSING DATABASE: @rzyan777",
    "> LOADING NEON_PROTOCOL.EXE...",
    "> BYPASSING SECURITY...",
    "> SYSTEM READY. WELCOME USER."
];

let line = 0;
function runIntro() {
    if (line < introLines.length) {
        terminal.innerHTML += introLines[line] + "<br>";
        line++;
        setTimeout(runIntro, 600);
    } else {
        setTimeout(() => {
            document.getElementById('intro').style.display = 'none';
            document.getElementById('main-content').style.display = 'flex';
            startMatrix();
        }, 800);
    }
}
runIntro();

// 2. Matrix Rain Effect
function startMatrix() {
    const canvas = document.getElementById('matrix');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const characters = "017";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#00f2ff";
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {
            const text = characters[Math.floor(Math.random() * characters.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(draw, 35);
}

// 3. 3D Tilt Effect
const card = document.getElementById('tilt-card');
document.addEventListener('mousemove', (e) => {
    let x = (window.innerWidth / 2 - e.pageX) / 20;
    let y = (window.innerHeight / 2 - e.pageY) / 20;
    card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});