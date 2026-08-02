const cards = document.querySelectorAll(".card");

cards.forEach(card=>{
    card.addEventListener("mouseenter",()=>{
        card.style.border = "2px solid orange";
    });

    card.addEventListener("mouseleave",()=>{
        card.style.border = "none";
    });
});