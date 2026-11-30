const categoryFilter = document.getElementById("categoryFilter");
const productItems = document.querySelectorAll(".product-item");

function filterProducts() {
    const selectedCategory = categoryFilter.value;

    productItems.forEach (function(product){
        const matchesCategory =
            selectedCategory === "all" ||
            product.dataset.category === selectedCategory;
        product.classList.toggle("d-none", !matchesCategory);
    });
}

if (categoryFilter){
    categoryFilter.addEventListener("change", filterProducts);
}

const contactForm = document.getElementById("contactForm");

if (contactForm){
    contactForm.addEventListener("submit", function(event){
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const emailInput = document.getElementById("email");
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const formResult = document.getElementById("formResult");

        if (name === ""){
            formResult.textContent = "Please enter your full name.";
            formResult.style.color = "#D9534F";
        }  else if (emailInput.value.trim() === ""){
            formResult.textContent = "Please enter your email address.";
            formResult.style.color = "#D9534F";
        }  else if (!emailInput.checkValidity()){
            formResult.textContent = "Please enter a valid email address.";
            formResult.style.color = "#D9534F";
        }  else if (subject === ""){
            formResult.textContent = "Please enter a subject.";
            formResult.style.color = "#D9534F";
        }  else if (message === ""){
            formResult.textContent = "Please enter your message.";
            formResult.style.color = "#D9534F";
        }  else {
            formResult.textContent = "Thank you! Your message has been submitted succesfully.";
            formResult.style.color = "#3978B8";

            contactForm.reset();
        }
    });
}