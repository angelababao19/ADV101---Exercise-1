
//map()

const prices = [4, 8, 15, 16, 23, 42]
const discountPrices = prices.map(price => price * 0.5)

console.log(prices)
console.log(discountPrices)










const products = [
    {name: "Laptop", price: 499, color: "white"},
    {name: "Smartphone", price: 899, color: "black"},
    {name: "Headphones", price: 100, color: "white"},
    {name: "Tablet", price: 199, color: "grey"},
    {name: "Keyboard", price: 210, color: "blue"}
]

//map()

const discounts = products.map((product) => {
    return {
        ...product,
        price: product.price * 0.5
    }
})
console.log(discounts)

// filter()

// const affordableProducts = products.filter(product => product.price < 200)
// console.log(affordableProducts)

const affordableProducts = products.filter(product => product.color === "white")
console.log(affordableProducts)

