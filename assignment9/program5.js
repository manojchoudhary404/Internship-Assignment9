// filter() – Remove Even Numbers
function getOddNumbers(numbers) {
    return numbers.filter(num => num % 2 !== 0);
  }
  
  console.log(getOddNumbers([1, 2, 3, 4, 5, 6]));
  // [1, 3, 5]