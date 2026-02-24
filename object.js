let student = { Id: 101, name: 'John', subject: 'react', }
console.log("student:", student)

//access or read partcular key value
console.log("Name:", student.name)
console.log("subject:", student['subject'])

//update value
student.name = 'John smith'
console.log("name:", student.name)
console.log("student:", student)

//adding new key value
student.address = 'banglore'
console.log("student:", student)

//array of objects
let emp = [
    { id: 101, empName: 'john', location: 'banglore' },
    { id: 102, empName: 'bob', location: 'mysore' },
    { id: 103, empName: 'john', location: 'belgaum' },
    { id: 104, empName: 'henry', location: 'hubli' },
    { id: 105, empName: 'mary', location: 'banglore' },

]

console.log("employee:", emp)
console.log("single record:", emp[3])
console.log("emp Name:", emp[4].empName)

emp.map((d) => {
    if (d.empName === 'john' || d.location === 'banglore') {
        d.empName = 'john smith'
    }
    console.log(d)

})



