function sayYes() {
    let result = document.getElementById("result");
    result.innerHTML = "I knew you would say YES 😍 I love you forever 💕";
    result.classList.remove("hidden");
}

function moveButton() {
    let button = document.querySelector(".no-btn");

    let x = Math.floor(Math.random() * 300) - 150;
    let y = Math.floor(Math.random() * 300) - 150;

    button.style.transform = `translate(${x}px, ${y}px)`;
}
