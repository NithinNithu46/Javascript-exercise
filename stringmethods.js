//charAt()

let txt = "Hello"
console.log("value is:", txt.charAt(4)); //o
console.log("value is:", txt.charAt(1)); //e

//charCodeAt && codePointAt
console.log("letter e UTF code is:", txt.charCodeAt(1));
console.log("letter e UTF code is:", txt.charCodeAt(0));

//concat 
let txt2 = ' Henry'
let txt3 = ' hello'
console.log("merges str:", txt.concat(txt2, txt3));

//endswith
let txt4 = 'bye4dsfdfgH'
console.log("endswith", txt4.endsWith('h'));//false
console.log("endswith", txt4.endsWith('fgH'));//true
console.log("endswith", txt4.endsWith(' '));//false
console.log("endswith", txt4.endsWith(''));//true

//includes
let txt5 = 'flowerf '
console.log("includes", txt5.includes('o'));//true

//indexOf
let txt6 = 'appleprrp'
console.log("indexof", txt6.indexOf('p'));//2
console.log("indexof at particular location", txt6.indexOf('p', 2));//2
console.log("indexof at particular location", txt6.indexOf('p', 3));//3 

//lastIndexOf
console.log("lastindexof", txt6.lastIndexOf('p'))//8

//search
console.log("search", txt5.search('F'));//-1

//toUppercase
let x = 'i like java.java is pggm lang'
console.log('toUppercase:', x.toUpperCase())

//toLowercase
let y = 'I LIKE REACT'
console.log('toLowercase:', y.toLowerCase())

//length
console.log('length of string:', y.length)

//replace and replaceAll
console.log('replace:', x.replace('java', 'js'))
console.log('replaceAll:', x.replaceAll('java', 'js'))

//repeat
console.log('repeat:', txt5.repeat(5))

//split()
console.log('split', txt6.split())
console.log('split', txt6.split(''))

//slice && substring
console.log('slice:', x.slice(2, 12))
console.log('substring:', x.substring(4, 12));

//trim
let x1 = '  I like react and js  '
console.log('trim:', x1.trim());
let x2 = x1.trim()
console.log('length after trim:', x2.length)


