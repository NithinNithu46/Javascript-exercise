// // scope of identifier - var, let and const

// // scope of var

//var num = 20
//console.log("Welcome to scope level topics")
//function display() {
//  var res = num * num
//var txt = "JS"
//console.log("result:", res)
//console.log("inside:", txt)
//if (num === 20) {
//  var txt1 = 'Reactjs'
// console.log("inside if block:", txt1)
//}
//console.log("inside function block:", txt1)
//}
//console.log("outside:", txt)
//console.log("outside if block:", txt1)
//console.log("hello")
//display()
//console.log("hi")

//scope for let
//let num = 20
//console.log("let scope")
//function display() {
//let res = num * num
//let txt = "hello"
//console.log("result:", res)
//console.log("inside:", txt)
//if (num === 20) {
//let txt1 = "Reactjs"
//console.log("inside if block:", txt1)

//}
//console.log("inside function block:", txt1)/// throws error bcz cant access block scope variable

//}
//console.log("outside function block:", txt1)/// throws error becoz cant access block scope variable
//console.log("Welcome to js class")
//console.log("outside:", txt)//throws error bcz cant access local scope variable
//display()
//console.log("console called")

// scope for const
//const num = 20
//console.log("const scope")
//function display() {
//  const res = num * num
//  const txt = "hello"
// console.log("result:", res)
// console.log("inside:", txt)
//if (num === 20) {
// const txt1 = "Reactjs"
// console.log("inside if block:", txt1)

//}
//console.log("inside function block:", txt1)/// throws error bcz cant access block scope variable

//}
//console.log("outside function block:", txt1)/// throws error becoz cant access block scope variable
//console.log("Welcome to js class")
//console.log("outside:", txt)//throws error bcz cant access local scope variable
//display()
//console.log("console called")



//redclaration and reassignment for 'var'

//var x = 10
//var x = 20 // redeclaration
//console.log("x:", x)

//var y = 15
//y = 25
//console.log("y:", y)

//redeclaration and reassignment for 'let'

//let x = 10
//x = 25
//let x = 15 // not allowed
//console.log("x:", x)

////redeclaration and reassignment for 'const'
//const x = 10
//x = 25  /// does not allow reassignment
//const x = 20 /// does not allow redeclaration
//console.log("x:", x)

//const car = { color: 'pink', model: 2025, price: '$4' }
//const car = { color: 'pink', model: 2025, price: '$4' }
//console.log("car:", car)
//car.color = 'purple'
//console.log("car:", car)

//hoisting for 'var'

//x = 10
//console.log("x:", x)
//var x

// hoisting for 'let'
//console.log("x:," x)
//let x = 10

//hoisting for 'const'
//console.log("x:", x)
//const x = 10

//general function hoisting
//greet()
//console.log("hosting topics")
//function greet() {
// console.log("welcome to js class")

//}

//arrow function hoisting
//greet() //does not allow hoisting
//const greet = () => console.log("welcome to js class")
//greet()

//set timeout() && setInterval()
setTimeout(() => {
    console.log("i am called after few seconds")
}, 2000)

setInterval(() => {
    console.log("i am called after few seconds")
    document.writeln("i am called after few seconds")
}, 2000)
