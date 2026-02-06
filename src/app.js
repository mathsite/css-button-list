fetch("buttons.json")
  .then(res => res.json())
  .then(buttons => {
    const root = document.getElementById("buttons");

    buttons.forEach(btn => {
      const card = document.createElement("div");
      card.className = "button-card";

      card.innerHTML = `
        <h3>${btn.name}</h3>
        <p>by ${btn.author}</p>
        <button class="${btn.class}">Click me</button>
      `;

      root.appendChild(card);
    });
  });
// button by alex manochio
fetch("buttons.json")
  .then(res => res.json())
  .then(buttons => {
    const root = document.getElementById("buttons");

    buttons.forEach(btn => {
      const card = document.createElement("div");
      card.className = "button-card";

      card.innerHTML = `
        <h3>${btn.name}</h3>
        <p>by ${btn.author}</p>
        <div>
          <button class="${btn.class}"></button>
          ${btn.label ? `<div class="wand-label">${btn.label}</div>` : ""}
        </div>
      `;

      root.appendChild(card);
    });
  });
