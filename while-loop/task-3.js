/***

Subtask-1:

Display sum of all the odd numbers from 81 to 131.

 */

let nums = 81;
let sum = 0;
while (nums <= 131) {
  if (nums % 2 !== 0) {
    sum += nums;
  }
  nums++;
}
console.log("sum of all the odd numbers :", sum);

/***

Subtask-2:

Display sum of all the even numbers from 206 to 311.

 */

let num = 206;
let total = 0;
while (num <= 311) {
  if (num % 2 === 0) {
    total += num;
  }
  num++;
}
console.log("sum of all the even numbers", total);
