const messages = [
  {
    eyebrow: "TRANSMISSION OPENED",
    title: "Hey, you.",
    copy: "Before you disappear into sleep, I have a tiny thing for you.",
    button: "Continue",
    note: "No suspicious activity detected. Yet."
  },
  {
    eyebrow: "IMPORTANT ANNOUNCEMENT",
    title: "You made it.",
    copy: "Through today, at least. Whatever kind of day it was, you got to the end of it.",
    button: "Next message",
    note: "That counts. Just saying."
  },
  {
    eyebrow: "SYSTEM OBSERVATION",
    title: "A small reminder",
    copy: "You do not have to figure everything out tonight. Some things can wait until morning.",
    button: "Keep going",
    note: "Even your brain deserves office hours."
  },
  {
    eyebrow: "PRIORITY: WHOLESOME",
    title: "One more thing",
    copy: "Somewhere, someone thought you were worth making a whole little website for.",
    button: "Wait, really?",
    note: "This message is oddly specific."
  },
  {
    eyebrow: "MESSAGE DECRYPTED",
    title: "Yes. Really.",
    copy: "So take a breath, get comfortable, and let today be done. You have permission to rest.",
    button: "Final transmission",
    note: "End of serious system notifications."
  },
  {
    eyebrow: "TRANSMISSION COMPLETE",
    title: "Goodnight. ♡",
    copy: "Sleep well, you. May tomorrow be a little kinder and your dreams be wonderfully weird.",
    button: "Read it again",
    note: "Connection closed. Sweet dreams."
  }
];

const eyebrow = document.querySelector("#eyebrow");
const heading = document.querySelector("#heading");
const copy = document.querySelector("#copy");
const button = document.querySelector("#next-button");
const count = document.querySelector("#step-count");
const progress = document.querySelector("#progress-fill");
const footnote = document.querySelector("#footnote");
const panel = document.querySelector(".panel");

let current = 0;

function renderMessage(index) {
  const message = messages[index];

  panel.classList.remove("change");
  // Restart the animation so it plays on every message change.
  void panel.offsetWidth;
  panel.classList.add("change");

  eyebrow.textContent = message.eyebrow;
  heading.textContent = message.title;
  copy.textContent = message.copy;
  button.innerHTML = "";
  button.append(document.createTextNode(message.button + " "));
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = index === messages.length - 1 ? "↻" : "↗";
  button.append(arrow);

  count.textContent = index === messages.length - 1
    ? "COMPLETE · 06 / 06"
    : `MESSAGE ${String(index + 1).padStart(2, "0")} / 06`;
  progress.style.width = `${((index + 1) / messages.length) * 100}%`;
  footnote.textContent = message.note;
}

button.addEventListener("click", () => {
  current = current === messages.length - 1 ? 0 : current + 1;
  renderMessage(current);
});

renderMessage(current);
