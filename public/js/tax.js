let taxSwitchBtn = document.getElementById("flexSwitchCheckDefault");

taxSwitchBtn.addEventListener("change", () => {
  let taxInfo = document.getElementsByClassName("tax-info");
  let priceWithTax = document.getElementsByClassName("price-with-tax");

  for (let i = 0; i < taxInfo.length; i++) {
    if (taxSwitchBtn.checked) {
      taxInfo[i].style.display = "block";
      let basePrice = parseFloat(priceWithTax[i].getAttribute("data-price"));
      let finalPrice = Math.round(basePrice * 1.18);
      priceWithTax[i].innerText = "₹" + finalPrice.toLocaleString("en-IN");
    } else {
      taxInfo[i].style.display = "none";
    }
  }
});
