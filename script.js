// Fun Fact Generator

const facts = [
    "Honey never spoils.",
    "Octopuses have three hearts.",
    "Bananas are berries.",
    "A group of kittens is called a kindle.",
    "The Eiffel Tower can grow taller in summer."
];

const factBtn = document.getElementById("factBtn");

if (factBtn) {
    factBtn.addEventListener("click", () => {
        const randomIndex = Math.floor(
            Math.random() * facts.length
        );

        document.getElementById("factText").textContent =
            facts[randomIndex];
    });
}


// Contact Form Validation

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", (event) => {

        let valid = true;

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("messageError").textContent = "";

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "") {
            document.getElementById("nameError").textContent =
                "Please enter your name.";
            valid = false;
        }

        if (email === "") {
            document.getElementById("emailError").textContent =
                "Please enter your email.";
            valid = false;
        }

        if (message === "") {
            document.getElementById("messageError").textContent =
                "Please enter a message.";
            valid = false;
        }

        if (!valid) {
            event.preventDefault();
        }
    });

}