const removeFromArray = function(arr, ...argumentsToRemove) {
  return arr.filter(item => !argumentsToRemove.includes(item))
};

// Do not edit below this line
module.exports = removeFromArray;
