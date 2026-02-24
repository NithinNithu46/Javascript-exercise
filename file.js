//spread operator(...)
let x = [5, 6, 7, 8]
let y = [1, 2, 3, 4]
let z = [...x, ...y]
console.log("z:", z)

let obj1 = { id: 1, name: 'john' }
let obj2 = { id: 2, name: 'henry' }
let obj3 = { ...obj1, ...obj2 }
console.log('obj3:', obj3)

//rest operator(...)

function display(a, b, ...c) {
    console.log("a:", a, "b:", b, "c:", c)
}
display('apple', 'mango', 'orange', 'lemon', 'kiwi')

//shallow copy and deep copy
let person = { id: 1, name: 'john', city: 'texas' }
console.log("original person:", person)

let shallowcopy = person
console.log("before changes shallowcopy:", shallowcopy)

shallowcopy.city = 'Austin'
console.log("after changes shallowcopy:", shallowcopy)
console.log("after changes shallowcopy,original obj:", person)

//deep copy

let car = { id: 1, model: 2025, color: 'red' }
console.log('original car obj', car)

let deepcopy = structuredClone(car)
//let deepcopy = JSON.parse(JSON.stringify(car))
deepcopy.color = 'pink blue'

console.log('after deep copy obj changes', deepcopy)
console.log('after deep copy obj changes, original obj', car)
