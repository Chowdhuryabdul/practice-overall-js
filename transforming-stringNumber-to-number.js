var orangePrice = "40"
var applePrice = 30;
var mangoPrice = "56.8"
console.log(parseInt (orangePrice) + applePrice + parseFloat (mangoPrice));


/* --->> there is an important aspect of adding fraction number. if you want add 0.1 + 0.2 - sometimes you will get big number(0.30000000000000004)instead of getting 0.3. 
So to fix this you have to add toFixed() and say the number about how many you want to after fraction.
In case of using this method it will make the number string, so i need to use parseFloat her to make it number
*/

var first = 0.1;
var second = 0.2;
var total = first + second;
console.log(total.toFixed(2));

/* ---> if you devide number with 0 - 50/0 - you will get the answer infinity. if you out negative (-) before the number, you will get negative infinity */

const num = 50 / 0;
console.log(num);
const num1 = -50 / 0;
console.log(num1);