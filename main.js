/*
- Create a program which does the following, then save and submit the link to your Repl.it project:
    - For each number from 1-100, the program prints the number (using console.log)
    - If the number is evenly divisible by 3, the program also prints "fizz"
    - If the number is evenly divisible by 5, the program also prints "buzz"
    - If it's evenly divisible by both, it prints "fizzbuzz"
    - The program should use a method to determine what to print.
*/


// const output = fizzBuzz();
// console.log(output);

for (let i = 1; i <= 100; i++) {
    console.log(fizzBuzz(i));
}

function fizzBuzz(input) {
  if (typeof input !== 'number')
    return `${input} Not a number`;

  if (input % 3 === 0 && input % 5 === 0) 
    return 'FizzBuzz';

  if (input % 3 === 0) 
    return 'Fizz';

  if (input % 5 === 0) 
    return 'Buzz';

  return input;
}
