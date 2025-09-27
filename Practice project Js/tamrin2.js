// * Create a shopping cart array → use `map`, `filter`, `reduce`.

const cart = [
    {name :"Bag",quantity:6,price:50000},
    {name :"T-shirt",quantity:3,price:60000},
    {name :"Shoes",quantity:2,price:75000},
    {name :"Socks",quantity:10,price:40000},
    {name :"Towel",quantity:5,price:35000},
]

const lowestnumber = cart.filter(item => item.quantity > 3);
const withTotal = cart.map(item => item.price * item.quantity)
const totalPrice = withTotal.reduce((sum,item) => sum+item)
console.log("/:آیتم های بیشتر از تعداد 3:");
console.log(lowestnumber)
console.log(":/مجموع قیمت کل هر محصول")
console.log(withTotal)
console.log("مجموع کل قیمت ها:/")
console.log(totalPrice)