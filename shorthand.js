var price = 20;
// price = price + 10;
price += 10 /* i can write it in this way if i need to add new value in the same variable. */
console.log(price);

var fridge = 35000;
// fridge = fridge - 1000;
fridge -= 1000;
console.log(fridge);

var orangePrice = 40;
// orangePrice = orangePrice * 3;
orangePrice *= 3;
console.log(orangePrice);

var first = "Mobarak"
var second = "Talukdar"
console.log(first + second);

var firstNumber = 40;
var secondNumber = "30"

/* when in case of adding function if one number is string mode it will not work properly in case of addEventListener, but in case of subtract, multiplication it will work fine. */
// console.log(firstNumber + secondNumber); 
// console.log(firstNumber - secondNumber);


/* The Number() method convert values to a number */
var x = Number("45");
console.log(typeof x);
var x = Number(true);
console.log(x);
var y = Number(false);
console.log(y);
var z = Number("abc")
console.log(z);

var math = 30;
var bangla = 70;
var biology = 33;
var chemistry = 77.98;
var physics = 33;


var total = math + bangla + biology + chemistry + physics;
var average = total / 5
console.log(average.toFixed(2));

var theNumber = 139;
var remainder = theNumber % 5;
console.log(remainder);