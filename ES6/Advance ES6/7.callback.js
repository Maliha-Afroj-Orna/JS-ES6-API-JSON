// document.getElementById('btn').addEventListener('click', function(event) {

// })

// callback function --> kono akta function parameter hisebe diye rakhbo, porey jokhon drkr hobey tokhon oita call korbe
// addEventListener('click', function() {});


// kono akta function k parameter hisebe pass kora jay --> boloKobul is a function
function settleLife(name, isBCS, marriage, patri) {
    if(isBCS) {
        marriage(patri);
    }
}
function boloKobul (patri) {
    console.log('kobul', patri);
}
settleLife('Tomal', true, boloKobul, 'Nari'); // kobul Nari

// boloKobul('Pori');