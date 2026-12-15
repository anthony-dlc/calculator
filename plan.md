# Calculator Project

> Don't forget to commit early & often! You can reference the Commit Messages lesson here!

## Use cases (expectations about your project)

1. ✅Your calculator is going to contain functions for all of the basic math operators you typically find on calculators, so start by creating functions for the following items and testing them in your browser's console:

- `add`
- `subtract`
- `multiply`
- `divide`

2. ✅A calculator operation will consist of a number, an operator, and another number. For example, `3 + 5`. Create three variables, one for each part of the operation. You'll use these variables to update your display later.

3. ✅Create a new function `operate` that takes an operator and two numbers and then calls one of the above functions on the numbers.

4. ✅Create a basic HTML calculator with buttons for each digit and operator (including `=`).
   - Don't worry about making them functional just yet.
   - There should also be a display for the calculator. Go ahead and fill it with some dummy numbers so it looks correct.
   - Add a "clear" button.

5. ✅Create the functions that update one of your number variables when the calculator's digit buttons are clicked. Your calculator's display should also update to reflect the value of that number variable.

6. ✅Make the calculator work! You'll need to store the first and second numbers input by the user and then `operate()` on them when the user presses the `=` button, according to the operator that was selected between the numbers.
   - You should already have the code that can populate the display, so once `operate` has been called, update the display with the result of the operation.
   - This is the hardest part of the project. You need to figure out how to store all the values and call the `operate` function with them. Don't feel bad if it takes you a while to figure out the logic.

7. ✅Gotchas

Watch out for and fix these bugs if they show up in your code:

- Your calculator should not evaluate more than a single pair of numbers at a time. For example, this is how your calculator should function:
  1. Enter a number (`12`).
  2. Enter an operator (`+`).
  3. Enter a second number (`7`).
  4. Enter a second operator (`-`). At this point, it should evaluate the initial pair of numbers (`12 + 7`), then display the result (`19`).
  5. Enter another number (`1`).
  6. Enter another operator or
