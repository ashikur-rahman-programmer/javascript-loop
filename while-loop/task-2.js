/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */
let nums = 61;
while (nums <= 100) {
  if (nums % 2 !== 0) {
    console.log("odd number :", nums);
  }
  nums++;
}

/***

Subtask-2:

Find all the even numbers from 78 to 98.

 */
let num = 78;
while (num <= 98) {
  if (num % 2 === 0) {
    console.log("even number :", num);
  }
  num++;
}
