const add = function(a, b) {
	return a += b;
};

const subtract = function(a, b) {
	return a -= b;
};

const sum = function(arr) {
	let total = 0;

  for(let i = 0; i < arr.length; i++){
    total += arr[i];
  }

  return total;
};

const multiply = function(arr) {
  let productOfNumbers = 1;
  
  for(let i = 0; i < arr.length; i++){
    productOfNumbers *= arr[i];
  }

  return productOfNumbers;
};

const power = function(a, b) {
	return a **= b;
};

const factorial = function(n) {
	if(n === 0 || n === 1){
    return 1;
  }else{
    return n * factorial(n - 1);
  }
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
