
  const tabs = document.querySelectorAll(".filter-tabs button");
  const products = document.querySelectorAll(".product-card");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      // remove active from all
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const category = tab.textContent.toLowerCase();

      products.forEach(product => {
        if (product.dataset.category === category) {
          product.style.display = "block";
        } else {
          product.style.display = "none";
        }
      });
    });
  });
 
