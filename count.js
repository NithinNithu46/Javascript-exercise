let count = 0

document.getElementById('increment').onclick =
    function () {
        if (count >= 6) {
            alert('you reaced max limit to increment')
        } else {
            count += 1
            document.getElementById('span1').innerHTML = count
        }
    }

document.getElementById('decrement').onclick =
    function () {
        if (count <= 0) {
            alert('you reaced min limit to decrement')
        } else {
            count += 1
            document.getElementById('span1').innerHTML = count
        }
    }

document.getElementById('reset').onclick =
    function () {
        count = 0
        document.getElementById('span1').innerHTML = count
    }

let txt = 'Thank you for visiting'
document.getElementById('btn1').onclick =
    function () {
        document.getElementById('lbl1').textContent = txt
    }

document.getElementById('btn2').onclick =
    function () {
        document.getElementById('lbl1').textContent = 'welcome to besent tech'
    }

