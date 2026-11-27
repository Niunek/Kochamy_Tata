
const button = document.getElementById("openBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.classList.remove("hidden");
  button.textContent = "Wszystkiego najlepszego, Tato! ❤️";
  button.disabled = true;

  message.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.textContent = ["❤️", "✨", "⭐", "💛"][Math.floor(Math.random() * 4)];
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-30px";
    heart.style.fontSize = "20px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";
    heart.style.transition = "transform 3s linear, opacity 3s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.style.transform = `translateY(${window.innerHeight + 60}px) rotate(360deg)`;
      heart.style.opacity = "0";
    }, 50);

    setTimeout(() => heart.remove(), 3200);
  }
});
