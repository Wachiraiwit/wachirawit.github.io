const products = [
  {
    id: 1,
    name: "เสื้อยืด",
    price: 250,
    category: "เสื้อผ้า",
    image: "img/Workout clothes.avif"
  },
  {
    id: 2,
    name: "กางเกงยืด",
    price: 60,
    category: "เสื้อผ้า",
    image: "img/Workout pants.jpg"
  },
  {
    id: 3,
    name: "ถุงเท้า",
    price: 99,
    category: "เสื้อผ้า",
    image: "img/sock.jpg"
  },
  {
    id: 4,
    name: "เสื้อแขนยาว",
    price: 199,
    category: "เสื้อผ้า",
    image: "img/yao.jpg"
  },
  {
    id: 5,
    name: "พิซซ่า",
    price: 299,
    category: "อาหาร",
    image: "img/pizza.jpg"
  },
  {
    id: 6,
    name: "ข้าวไข่เจียว",
    price: 99,
    category: "อาหาร",
    image: "img/egg.jpg"
  },
  {
    id: 7,
    name: "สลัดผัก",
    price: 79,
    category: "อาหาร",
    image: "img/salad.jpg"
  },
  {
    id: 8,
    name: "ซูชิ",
    price: 120,
    category: "อาหาร",
    image: "img/sushi.jpg"
  },
  {
    id: 9,
    name: "น้ำเปล่า",
    price: 1200,
    category: "เครื่่องดื่ม",
    image: "img/water.jpg"
  },
   {
    id: 10,
    name: "โค้ก",
    price: 12,
    category: "เครื่่องดื่ม",
    image: "img/coke.jpeg"
  },
   {
    id: 11,
    name: "ชาไข่มุก",
    price: 300,
    category: "เครื่่องดื่ม",
    image: "img/bobba.jpg"
  },
   {
    id: 12,
    name: "น้ำแดง",
    price: 10,
    category: "เครื่่องดื่ม",
    image: "img/red.jpg"
  },
  {
    id: 13,
    name: "มือถือ",
    price: 9200,
    category: "ของใช้",
    image: "img/phone.webp"
  },
   {
    id: 14,
    name: "สมุด",
    price: 50,
    category: "ของใช้",
    image: "img/note.jpg"
  },
   {
    id: 15,
    name: "จอคอม",
    price: 30000,
    category: "ของใช้",
    image: "img/HP.jpg"
  },
   {
    id: 16,
    name: "ปากกา",
    price: 10,
    category: "ของใช้",
    image: "img/pen.jpg"
  },

];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentCategory = "ทั้งหมด";
let keyword = "";


function renderProducts(data) {
  const productDiv = document.getElementById("products");
  productDiv.innerHTML = "";
  if (data.length === 0) {
    productDiv.innerHTML = `
      <h2 style="grid-column:1/-1;text-align:center;">
      ไม่พบสินค้า
      </h2>
    `;
    return;
  }


  data.forEach(product => {
    productDiv.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">
          ${product.price.toLocaleString()} บาท
        </p>
        <button onclick="addToCart(${product.id})">
          เพิ่มลงตะกร้า
        </button>
      </div>
    `;
  });
}


function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const item = cart.find(p => p.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({
      ...product,
      qty: 1
    });
  }
  updateCart();
}


function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
    <div class="cart-item">
        <div class="cart-info">
            <img src="${item.image}" width="60">
            <div>
                <strong>${item.name}</strong>
                <br>
                ${item.price.toLocaleString()} บาท
            </div>
        </div>
        <div>
            <button class="qty-btn"
            onclick="changeQty(${item.id},-1)">
            -
            </button>


            <span>${item.qty}</span>
            <button class="qty-btn"
            onclick="changeQty(${item.id},1)">
            +
            </button>


            <button class="qty-btn remove"
            onclick="removeItem(${item.id})">
            ×
            </button>
        </div>
    </div>
    `;
  });


  document.getElementById("total-price").innerText =
    total.toLocaleString();
  document.getElementById("cart-count").innerText =
    cart.reduce((sum, item) => sum + item.qty, 0);
  localStorage.setItem("cart", JSON.stringify(cart));


}


function changeQty(id, value) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.qty += value;
  if (item.qty <= 0) {
    cart = cart.filter(p => p.id !== id);
  }
  updateCart();
}


function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}


function filterProducts(category) {
  currentCategory = category;
  applyFilter();
}


function applyFilter() {
  let data = [...products];
  if (currentCategory !== "ทั้งหมด") {
    data = data.filter(
      p => p.category === currentCategory
    );
  }


  if (keyword !== "") {
    data = data.filter(
      p => p.name.toLowerCase().includes(keyword)
    );
  }
  renderProducts(data);
}


document
.getElementById("search")
.addEventListener("keyup", function(e){
  keyword = e.target.value.toLowerCase();
  applyFilter();
});


updateCart();
renderProducts(products);