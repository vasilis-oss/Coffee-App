const btn = document.getElementById('btn');
const grCoffee = document.getElementById('grCoffee');
const freddo = document.getElementById('freddo');
const cupuchino = document.getElementById('cupuchino');

let count1 = 0;
let count2 = 0;
let count3 = 0;


function increaseBtn() {
    count1++;
    grCoffee.textContent = count1;
}

function decreaseBtn() { 
    if (count1 > 0) {
        count1--;
        grCoffee.textContent = count1;
    }
}

function increaseBtn1() {
    count2++;
    freddo.textContent = count2;
}

function decreaseBtn1() { 
    if (count2 > 0) {
        count2--;
        freddo.textContent = count2;
    }
}

function increaseBtn2() {
    count3++;
    cupuchino.textContent = count3;
}

function decreaseBtn2() { 
    if (count3 > 0) {
        count3--;
        cupuchino.textContent = count3;
    }
}

btn.addEventListener('click', () => {

    const userName = document.getElementById('username').value;
    const price1 = parseFloat(document.getElementById('priceGrCoffe').value);
    const price2 = parseFloat(document.getElementById('priceFreddo').value);
    const price3 = parseFloat(document.getElementById('priceCupuchino').value);

    
    const total1 = price1 * count1;
    const total2 = price2 * count2;
    const total3 = price3 * count3;


    const grandTotal = (total1 + total2 + total3).toFixed(2);
    const details = document.getElementById('details');

    details.innerHTML = `${userName}, your order:<br>
    ${count1} Greek Coffee: ${total1.toFixed(2)}€<br>
    ${count2} Freddo: ${total2.toFixed(2)}€<br>
    ${count3} Cappuccino: ${total3.toFixed(2)}€<br><br>
    Total: ${grandTotal}€<br>
    Thank you!`;
});
