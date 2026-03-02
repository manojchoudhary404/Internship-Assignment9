// reduce() – Sum of Numbers
function sumNumbers(numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
  }
  
  console.log(sumNumbers([1, 2, 3, 4]));
  // 10