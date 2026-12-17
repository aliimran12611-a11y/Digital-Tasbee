let count = 0;

function show1() {
    count = count + 1
    document.getElementById("result").innerText = count
}

function show2() {
    if (count > 0) {
        count = count - 1
    }
    document.getElementById("result").innerText = count
}

function show3() {
    count = 0
    document.getElementById("result").innerText = count
}