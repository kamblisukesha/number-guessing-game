let MIN = 1;
let MAX = 100;
let secretNumber, attempts, gameOver;
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const attemptsEl = document.getElementById("attempts");
const bestEl = document.getElementById("bestScore");
const themeToggle = document.getElementById("themeToggle");
const hintEl = document.getElementById("hintText");

function applyTheme(theme) {
	document.body.classList.toggle("dark", theme === "dark");
	themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
}
applyTheme(localStorage.getItem("theme") || "light");
themeToggle.addEventListener("click", () => {
	const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
	localStorage.setItem("theme", newTheme);
	applyTheme(newTheme);
});

const confettiContainer = document.getElementById("confettiContainer");

function launchConfetti() {
	const colors = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93"];
	const count = 60;
	for (let i = 0; i < count; i++) {
		const piece = document.createElement("div");
		piece.className = "confetti-piece";
		piece.style.left = Math.random() * 100 + "vw";
		piece.style.background = colors[Math.floor(Math.random() * colors.length)];
		piece.style.animationDuration = (2 + Math.random() * 1.5) + "s";
		piece.style.animationDelay = (Math.random() * 0.3) + "s";
		confettiContainer.appendChild(piece);
		setTimeout(() => piece.remove(), 4000);
	}
}

let currentLevel = "medium";

function updateBestDisplay() {
	const best = localStorage.getItem("best_" + currentLevel);
	bestEl.textContent = "Best: " + (best ? best + " tries" : "--");
}

function retrigger(el, className) {
	el.classList.remove(className);
	void el.offsetWidth;
	el.classList.add(className);
}
let audioCtx;

function getAudioCtx() {
	if (!audioCtx) audioCtx = new(window.AudioContext || window.webkitAudioContext)();
	return audioCtx;
}

function playTone(freq, duration = 0.15, type = "sine", delay = 0) {
	const ctx = getAudioCtx();
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	osc.type = type;
	osc.frequency.value = freq;
	gain.gain.setValueAtTime(0.15, ctx.currentTime + delay);
	gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
	osc.connect(gain);
	gain.connect(ctx.destination);
	osc.start(ctx.currentTime + delay);
	osc.stop(ctx.currentTime + delay + duration);
}

function playWrongSound() {
	playTone(220, 0.15, "square");
}

function playCorrectSound() {
	playTone(523.25, 0.12, "sine", 0);
	playTone(659.25, 0.12, "sine", 0.12);
	playTone(783.99, 0.22, "sine", 0.24);
}

document.getElementById("lo").textContent = MIN;
document.getElementById("hi").textContent = MAX;
const diffButtons = document.querySelectorAll(".diff-btn");

diffButtons.forEach((btn) => {
	btn.addEventListener("click", () => {
		diffButtons.forEach((b) => b.classList.remove("active"));
		btn.classList.add("active");
		MIN = Number(btn.dataset.min);
		MAX = Number(btn.dataset.max);
		currentLevel = btn.dataset.level;
		document.getElementById("lo").textContent = MIN;
		document.getElementById("hi").textContent = MAX;
		updateBestDisplay();
		startGame();
	});
});

function getProximityHint(guess) {
	const distance = Math.abs(guess - secretNumber);
	const range = MAX - MIN;
	const percent = distance / range;
	if (percent <= 0.02) return "🔥 Burning hot!";
	if (percent <= 0.06) return "🌡️ Very warm";
	if (percent <= 0.15) return "😊 Warm";
	if (percent <= 0.35) return "😐 Cool";
	return "❄️ Ice cold";
}

function startGame() {
	secretNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
	attempts = 0;
	gameOver = false;
	message.textContent = "";
	setMessageStatus("");
	attemptsEl.textContent = "Attempts: 0";
	guessInput.value = "";
	guessInput.disabled = false;
	guessBtn.disabled = false;
	resetBtn.style.display = "none";
	guessInput.focus();
}

function setMessageStatus(status) {
	message.classList.remove("status-error", "status-correct", "status-low", "status-high");
	if (status) message.classList.add("status-" + status);
}



function handleGuess() {
	if (gameOver) return;
	const guess = Number(guessInput.value);
	if (!guessInput.value || guess < MIN || guess > MAX) {
		setMessageStatus("error");
		message.textContent = `Enter a number between ${MIN} and ${MAX}`;
		hintEl.textContent = "";
		retrigger(message, "animate");
		return;
	}

	attempts++;
	attemptsEl.textContent = "Attempts: " + attempts;

	if (guess === secretNumber) {
		setMessageStatus("correct");
		hintEl.textContent = "";
		const best = localStorage.getItem("best_" + currentLevel);
		const isNewBest = !best || attempts < Number(best);
		if (isNewBest) localStorage.setItem("best_" + currentLevel, attempts);
		if (isNewBest) launchConfetti();
		message.textContent =
			`Correct! It was ${secretNumber} (${attempts} tries)` + (isNewBest ? " 🏆 New best!" : "");
		updateBestDisplay();
		retrigger(message, "correct-pop");
		playCorrectSound();
		gameOver = true;
		guessInput.disabled = true;
		guessBtn.disabled = true;
		resetBtn.style.display = "block";
	} else if (guess < secretNumber) {
		setMessageStatus("low");
		message.textContent = "📈 Too Low!";
		hintEl.textContent = getProximityHint(guess);
		retrigger(message, "animate");
		retrigger(hintEl, "animate");
		retrigger(guessInput, "shake");
		playWrongSound();
	} else {
		setMessageStatus("high");
		message.textContent = "📉 Too High!";
		hintEl.textContent = getProximityHint(guess);
		retrigger(message, "animate");
		retrigger(hintEl, "animate");
		retrigger(guessInput, "shake");
		playWrongSound();
	}


	guessInput.value = "";
	guessInput.focus();
}

guessBtn.addEventListener("click", handleGuess);
resetBtn.addEventListener("click", startGame);
guessInput.addEventListener("keydown", (e) => {
	if (e.key === "Enter") handleGuess();
});
startGame();
