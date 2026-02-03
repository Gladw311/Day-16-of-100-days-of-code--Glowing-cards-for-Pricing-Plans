   const container = document.querySelector("#cards-container");
    const cards = document.querySelectorAll(".card");

    container.onmousemove = (e) => {
        for (const card of cards) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        }
    };

    // Reset glow when mouse leaves the card
    cards.forEach(card => {
        card.onmouseleave = () => {
            card.style.setProperty("--mouse-x", `-1000px`);
            card.style.setProperty("--mouse-y", `-1000px`);
        };
    });