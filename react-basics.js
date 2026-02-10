
const productcost = 10+2*8;
console.log(productcost);

const shippingcost = 5;
console.log(shippingcost);

const totalcost = productcost+shippingcost;
console.log(totalcost);

setInterval(() => {
    console.log(dayjs().format('hh:mm:ss'));
}, 1000);