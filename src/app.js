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
