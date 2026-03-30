let price = 100;

function getNextPrice(){
    const change = (Math.random()-0.5)*2;
    price += change;
    return Number(price.toFixed(2));
}

module.exports = {
    getNextPrice
}