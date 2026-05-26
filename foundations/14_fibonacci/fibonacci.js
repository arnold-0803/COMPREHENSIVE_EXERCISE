const fibonacci = function(n) {
  if(n === 0) return 0;
  if(n === 1) return 1;

  let prec2 = 0;
  let prec1 = 1;
  let current;

  for(let i = 2; i <= n; i++){
    current = prec1 + prec2;
    prec2 = prec1;
    prec1 = current;
  }

  return current;
};

// Do not edit below this line
module.exports = fibonacci;
