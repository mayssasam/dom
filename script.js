function updateTotal() {
  let total = 0;

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const unitPrice = Number(card.querySelector(".unit-price").innerText.replace(" $", ""));
    const quantity = Number(card.querySelector(".quantity").innerText);

    total += unitPrice * quantity;
  });

  document.querySelector(".total").innerText = total + " $";
}

document.querySelectorAll(".fa-plus-circle").forEach(btn => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.nextElementSibling; 
    quantitySpan.innerText = Number(quantitySpan.innerText) + 1;

    updateTotal();
  });
});

document.querySelectorAll(".fa-minus-circle").forEach(btn => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.previousElementSibling;

    if (Number(quantitySpan.innerText) > 0) {
      quantitySpan.innerText = Number(quantitySpan.innerText) - 1;
    }

    updateTotal();
  });
});

document.querySelectorAll(".fa-trash-alt").forEach(btn => {
  btn.addEventListener("click", function () {
    this.closest(".card-body").remove();
    updateTotal();
  });
});

document.querySelectorAll(".fa-heart").forEach(btn => {
  btn.addEventListener("click", function () {
    this.classList.toggle("liked");

    if (this.classList.contains("liked")) {
      this.style.color = "red";
    } else {
      this.style.color = "black";
    }
  });
});
