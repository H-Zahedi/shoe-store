let $ = document;
let backBtn = $.querySelector("#back");
let shoeTitle = $.querySelector("h1");
let shoeDesc = $.querySelector("p");
let shoeImage = $.querySelector("img");

let productsArray = [
  {
    id: 1,
    title: "Sport Shoe",
    price: 53,
    img: "https://picsum.photos/200/300",
    desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos tempore ab, voluptatem et ullam labore. (Sport Shoe)",
  },
  {
    id: 2,
    title: "Women Shoe",
    price: 81,
    img: "https://picsum.photos/200/301",
    desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos tempore ab, voluptatem et ullam labore. (Women Shoe)",
  },
  {
    id: 3,
    title: "Boots",
    price: 34,
    img: "https://picsum.photos/200/302",
    desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos tempore ab, voluptatem et ullam labore. (Boots)",
  },
];

let locationParams = new URLSearchParams(location.search)
let mainProductID = locationParams.get('id')

let mainProductObject = productsArray.find(function (product) {
    return product.id === Number(mainProductID)
})

if (mainProductObject) {
    shoeTitle.innerHTML = mainProductObject.title
    shoeDesc.innerHTML = mainProductObject.desc
    shoeImage.setAttribute('src', mainProductObject.img)
} else {
    location.href = 'http://127.0.0.1:5500/shoe-store.html'
}

backBtn.addEventListener('click', function () {
    history.back()
})
