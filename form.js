function show() {
    let fname = document.getElementById('input1').value
    let mname = document.getElementById('input2').value
    let lname = document.getElementById('input3').value
    let email = document.getElementById('input4').value

    if (fname === '') {
        alert('please enter first name')
    } else if (mname === '') {
        alert('please enter middle name')
    } else if (lname === '') {
        alert('please enter last name')
    } else if (email === '') {
        alert('please eneter email')
    } else {

        console.log('fname:', fname)
        document.getElementById('input1').value = ''
        document.getElementById('span1').innerHTML = fname

        console.log('mname:', mname)
        document.getElementById('input2').value = ''
        document.getElementById('span2').innerHTML = mname

        console.log('lname:', lname)
        document.getElementById('input3').value = ''
        document.getElementById('span3').innerHTML = lname

        console.log('email:', email)
        document.getElementById('input4').value = ''
        document.getElementById('span4').innerHTML = email





    }
    document.querySelector('.info').style.display = 'block'


}