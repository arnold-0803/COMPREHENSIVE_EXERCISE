const palindromes = function (str) {
  const alphanumeric = str.toLowerCase().replace(/[^a-z0-9]/g, '');

  return alphanumeric === alphanumeric.split("").reverse().join("");
};

// Do not edit below this line
module.exports = palindromes;
