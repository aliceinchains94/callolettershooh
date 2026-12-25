const letters = [
  ["you're stressed or pressured", "you will do great and there's no need to stress out! just take care of yourself and do your best"],
  ["you have a bad day", "this happens too whether we like it or not that's ok! try to do things you love or pass through it easily, maybe tomorrow will be better"],
  ["you feel alone", "there's always someone waiting for you, and always someone by your side! you aren't alone and i'll always stick by your side"],
  ["you reached an achievement", "i'm very proud of you! keep it up!! this is absolutely amazing and you should remember this moment!"],
  ["you feel loved", "this is one of the things you deserve, please don't ever doubt that you're unloveable and i love you with all my heart"],
  ["you overthink", "unless you have proper evidence to feel like you should overthink, there's nothing to be worrying about, do what you always wanted to do"],
  ["you feel peaceful", "think about what you love most and what makes you feel this way, that way you can understand yourself better and live the way you deserve to, you deserve so much more !"],
  ["you're tired", "take a rest, take care of yourself and don't think about anything else, breaks are extremely important"],
  ["i'm not there", "regardless of what happens, i keep my words and my promises, and i am with you whenever you need someone, don't ever forget that and i care about you no matter what"],
  ["you're mad", "reasonably so to feel this way, your feelings are valid and are just as important"]
];

const flower = `
<svg viewBox="0 0 100 100" aria-hidden="true">
  <g fill="#4a7fd6">
    ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="26" rx="17" ry="24" transform="rotate(${a} 50 50)"/>`).join("")}
  </g>
  <circle cx="50" cy="50" r="13" fill="#f5f9ff"/>
</svg>`;

const candy = `
<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M30 50 6 30v40zM70 50l24-20v40z" fill="#4a7fd6"/>
  <circle cx="50" cy="50" r="25" fill="#2f62bd"/>
  <path d="M35 40q18-8 30 6M34 56q14 14 30 4" fill="none" stroke="#dcecff" stroke-width="6" stroke-linecap="round"/>
</svg>`;

const container = document.getElementById("letters");
const dialog = document.getElementById("letter");

letters.forEach(([title, text], index) => {
  const icon = index % 2 === 0 ? flower : candy;
  const envelope = document.createElement("button");
  envelope.type = "button";
  envelope.className = "envelope";
  envelope.innerHTML = `${icon}<span>open when ${title}</span>`;
  envelope.addEventListener("click", () => {
    document.getElementById("letter-icon").innerHTML = icon;
    document.getElementById("letter-title").textContent = `open when ${title}`;
    document.getElementById("letter-text").textContent = text;
    dialog.showModal();
  });
  container.appendChild(envelope);
});

document.getElementById("close").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});