function add() {
    let a = 10, b = 20;
    let c = a + b;
    console.log("c:", c)
}
add()

//passing parameters or arguments

function subtraction(a, b) {
    let c = a - b
    console.log("c:", c)
}
subtraction(10, 5)


//returning values
function multiply(x, y) {
    console.log("hello")
    return x * y
    console.log("hi")
}
let product = multiply(5, 2)
console.log("product:", product)
//consol.log("product:", multiply(4,2))

//arrow functions
const greet = () => console.log("Welcome to functions in js")
greet()

const arithmeticOp = (a, b) => {
    console.log(`sum: ${a + b}`)
    console.log(`difference: ${a - b}`)
}
arithmeticOp(6, 2)

//if-else stmt

//windows -> prompt,alert and confirm
let marks = prompt("enter your marks:")
if (marks >= 80) {
    console.log("grade A")
} else if (marks <= 79 && marks >= 60) {
    console.log("grade B")
} else if (marks <= 59 && marks >= 40) {
    console.log("grade C")
} else {
    console.log("grade D")
}

//terinary operator
marks >= 80 ? console.log("grade A") : marks <= 79 && marks >= 60 ?
    console.log("grade B") : marks <= 59 && marks >= 40 ?
        console.log("grade C") :
        console.log("grade D")


//alert
alert("File submitted successfully")

//confirm
confirm("Are you sure you want to delete ?")

// == and === (strcict comparison)
let a = 10
a === '10' ? console.log("it is equal") : console.log("it is not equal")






