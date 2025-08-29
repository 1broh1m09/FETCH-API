let API = "https://fakestoreapi.com/products?limit=10"
let cardContainer = document.getElementById('card')
let cartContainer = document.getElementById('cart')

let cart = []

fetch(API)
    .then(res => res.json())
    .then(data => {
        data.forEach(item => {
            cardContainer.innerHTML += `
        <div class="card">
          <img class="image" src="${item.image}" alt="${item.title}">
          <p class="title">${item.title}</p>
          <p class="desc">${item.description.slice(0, 50)}...</p>
          <div class="next">
            <p class="price">$${item.price}</p>
            <button class="buybtn">Sotib olish</button>
          </div>
        </div>
      `
        })


        document.querySelectorAll(".buybtn").forEach((btn, index) => {
            btn.addEventListener("click", () => {
                alert("Mahsulot savatga qoshildi!")
                let product = data[index]

                cart.push(product)


                updateCart()
            })
        })
    })


function updateCart() {
    cartContainer.innerHTML = "<h2>Shopping Cart</h2>"
    let total = 0

    cart.forEach(item => {
        cartContainer.innerHTML += `<p>${item.title} - $${item.price}</p>`
        total += item.price
    })

    cartContainer.innerHTML += `<h3>Total: $${total.toFixed(2)}</h3>`
}
