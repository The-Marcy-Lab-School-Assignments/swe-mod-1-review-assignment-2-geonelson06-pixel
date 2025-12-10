# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Read the following code:

```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = playlist1;
playlist2.songCount = 15;
console.log(playlist1.songCount);
```

Part A: What will be logged to the console? Why?

Part B: How would you modify the code so that reassigning `playlist2.songCount` does NOT affect `playlist1`.songCount? Write the corrected code below your response (we've provided the broken code again for you to fix).

### Response 1

15 will be logged to the console. This happens because playlist1 and playlist2 both reference the exact same object in memory. When you change playlist2.songCount, you’re also changing playlist1.songCount because they point to the same place. To prevent this, you need to make a true copy of the object instead of referencing it. You can do this using the spread operator ({ ...playlist1 }).

**Corrected Code:**

```js
// fix this!
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = playlist1;
playlist2.songCount = 15;
console.log(playlist1.songCount);


const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = { ...playlist1 }; // true copy
playlist2.songCount = 15;
console.log(playlist1.songCount);
```
## Prompt 2

```js
const students = [
  { name: "Maya", grade: 92, passed: true },
  { name: "Jamal", grade: 78, passed: true },
  { name: "Destiny", grade: 88, passed: true },
  { name: "Marcus", grade: 95, passed: true }
];
```

For each task below, identify which array method (forEach, filter, map, find, or reduce) you would use.

1. You need to get an array containing only students who scored above 85.
2. You need to find the student named "Destiny" and update their grade to 90.
3. You need to calculate the average grade of all students.
4. You need to create an array of strings in the format: "Maya: 92"

### Response 2

Your response...

filter – because you want a subset of students with grade > 85.

find – because you're looking for one specific student named Destiny.

reduce – because you're combining values (all grades) into a single number (the average).

map – because you're transforming each student into a string like "Maya: 92".

## Prompt 3

We should expect that the code below prints the array `[ 'A', 'B', 'C', 'D' ]` but an error is thrown when the third line of code is executed.

Explain why this error occurs, how to fix it, and provide a suggestion for how to avoid this error in the future.

```js
const letters = ['a', 'b', 'c', 'd'];
const capitalize = (str) => str.toUpperCase();

const upperCaseLetters = letters.map(capitalize());
// Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase')

console.log(upperCaseLetters);
```

### Response 3

Your response...

The error occurs because the code incorrectly calls the function:

letters.map(capitalize());


capitalize() runs immediately, before map even executes.
Because it’s called with no argument, str becomes undefined, and calling undefined.toUpperCase() throws an error. Pass the function itself, not the result of calling it:

const upperCaseLetters = letters.map(capitalize);

If a function is meant to be used as a callback, do not add parentheses.

Add parentheses only when you want to call the function right now.

## Prompt 4

Given this code:

```js
const orders = [
  { id: 1, total: 45 },
  { id: 2, total: 23 },
  { id: 3, total: 67 }
];

const grandTotal = orders.reduce((sum, order) => {
  return sum + order.total;
}, 0);
```

- Part A: What will `grandTotal` equal after this code runs?
- Part B: Explain what the `0` at the end of the reduce method does. Why is it important?
- Part C: Walk through what happens in the FIRST iteration of reduce:
    - What is the value of sum?
    - What is the value of order?
    - What gets returned?

### Response 4

Your response...
Part A:

grandTotal will be 135.

45 + 23 + 67 = 135

Part B:

The 0 is the initial value of the accumulator (sum).
It’s important because:

It ensures the first iteration starts at a known, correct value.

Without it, reduce would start with the first element, which can cause bugs if the array is empty or if you need numeric addition.

Part C: First iteration breakdown

sum: starts at 0 (the initial value)

order: { id: 1, total: 45 } (the first item in the array)

returned value:
0 + 45 = 45 → this becomes the new sum for the next iteration