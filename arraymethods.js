let arr = ['hello', 56.23, true, null, undefined]
console.log("array:", arr)
console.log("arr:", arr[0][3])
console.log("arr:", arr[2][0])

//another way to create array
let arr1 = new Array('hi', 'java', 'react')
console.log("array1:", arr1)

// for loop using array
for (let x = 0; x < arr.length; x++) {
    console.log("for loop array element:", arr[x])
}

//array methods
let fruits = ['apple', 'banana', 'mango']
console.log("fruits:", fruits)

//push && unshift
fruits.push('orange')
console.log("fruits:", fruits)

fruits.unshift('grapes')
console.log("fruits:", fruits)

//pop && shift
fruits.pop()
console.log("fruits:", fruits)

fruits.shift()
console.log("fruits:", fruits)


//sort
let nums = [45, 23, 67, 12, 89, 5]
console.log('sort:', nums.sort())
console.log('sort:', nums.sort((a, b) => b - a))

//filter
let num1 = [12, 45, 67, 89, 23, 10, 4, 3]
let even = num1.filter((d) => d % 2 === 0)
console.log('even numbers:', even)

let odd = num1.filter((d) => d % 2 !== 0)
console.log('odd numbers:', odd)

//map()
let n1 = [2, 3, 4, 5]
//n1.map((data, index) => console.log('data:', data * 2, 'index:', index))
let res = n1.map((d, i) => d * 2)
console.log('result:', res)

//forEach
n1.forEach((d, i) => console.log(d * 2))

//slice
let n2 = ['i', 'like', 'java', 'and', 'js']
console.log('slice:', n2.slice(2, 12))

//splice
let n3 = ['i', 'like', 'java', 'and', 'js']
n3.splice(2, 1, 'react')
console.log('splice:', n3)