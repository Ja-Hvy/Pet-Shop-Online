(function(){
  function loadCart(){return JSON.parse(localStorage.getItem('kameo_cart')||'[]');}
  function saveCart(c){localStorage.setItem('kameo_cart',JSON.stringify(c));}

  document.addEventListener("DOMContentLoaded",()=>{
    document.querySelectorAll("section [class$='-card']").forEach(card=>{
      const name = card.querySelector("h3")?.innerText;
      const priceText = card.querySelector(".price")?.innerText.replace("$","");
      const price = parseFloat(priceText);
      const img = card.querySelector("img")?.src;

      if(!name||!price) return;
      const btn = document.createElement("button");
      btn.textContent="Add to Cart";
      btn.className = "add-to-cart-btn";
      btn.style.marginTop="6px";
      btn.onclick=()=>{
        const cart = loadCart();
        const found = cart.find(i=>i.name===name);
        if(found) found.qty++;
        else cart.push({name,price,image:img,qty:1});
        saveCart(cart);
        btn.textContent="✔ Added";
        setTimeout(()=>btn.textContent="Add to Cart",1000);
      };
      card.appendChild(btn);
    });
  });
})();