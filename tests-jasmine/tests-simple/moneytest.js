import formatCurrency from "../../scripts/utils/money.js";

console.log('testing with cents');

if (formatCurrency(2023) === '20.23'){
  console.log('passed');
}else{
    console.log('fail');
}

console.log('testing with 0');
if(formatCurrency(0) === '0.00'){
console.log('passed');
}else{
    console.log('fail');
}

console.log('rounding the cents')
if(formatCurrency(2000.9) === '20.01'){
    console.log('passed');
}else{
    console.log('failed')
}