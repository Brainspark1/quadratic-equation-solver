// ----------------- logic for explanation page -----------------

// fetching every single element that has a class name of explanation - every span on the page, to add clicking functionality collectively later on
const explanationElements = document.getElementsByClassName("explanation");

// declaring array to contain every explanation, whose index will match the corresponding explanation element fetched in the line above to be paired together in a for loop
const explanationArray = [
  `A polynomial is a mathematical expression made up of numbers (aka coefficients) and letters (aka variables) combined using addition and subtraction, with NO negative or fractional exponents/roots (like a square root √). 
  
For example, x^3 + 3x^2 - x + 7. Notice how each term is separated by either addition or subtraction, and that there are no negative or fractional exponents.
  `,
  `
A degree is the highest exponent that a single term in a polynomial is raised to. 

For example, in x^3 + 3x^2 - x + 7, the highest exponent is 3 of the first term. This makes the x^3 term the leading term, as it is the term with the highest power/degree of the entire polynomial. 

\n💡 Top Tip - sometimes, teachers may place the leading term in the middle of the polynomial and ask you to identify the degree. For example,

x^3 + 3x^2 + x^4 + 7, where the highest power is 4 of the x^4 term, but notice how it is not at the start of the polynomial. This is called not standard form notation, but we are getting there!
  `,
  `
You might have heard them as "forms" - these are the same thing.
`,
  `
This is known as function notation, relating the input variable, this case x, to a certain output variable, in this case f(x). Note that for x to be related to f(x), verbally said as a function of x, for every input of x, there can only be exactly one output value/value of f(x).
`,
  `
A mathematical representation of "not equal to."
`,
  `
A constant is a term in a polynomial that has x value, or a degree of 0, since x raised to the 0th power is just a 1 (a constant value that just isolates the corresponding coefficient as a result).
`,
  `
The vertex of the quadratic is the quadratic's turning point, in which on a graph it looks like it switches from decreasing to increasing or the other way around. You can visualize it like the point at which you can balance the quadratic's parabolic graph on, or pick it up from. 

Take a look at the image above if you want a visual depiction.
`,

  `
Also known as the x-intercepts, zeroes or roots of the function on the graph, but we are getting there!
`,
  `A fancy way of saying that the graph opens upward. You can think of concave up graphs as bowls that water can flow down into.`,

  `
  A fancy way of saying that the graph opens downward. You can think of concanve down graphs a sad face :(
  `,
  `
The size of the numerical value held by a variable.
`,
  `This is the point at which the quadratic function will go through the y-axis of the coordinate plane. Every quadratic function must have exactly one y-intercept.`,
  `These are the points at which the quadratic function will touch or go through the x-axis of the coordinate plane.`,
  `A property is a mathematical condition that will hold true for every situation of a certain number or scenario.`,
  `In case you haven't heard of this term before, the product is the result of multiplying some numbers/values together.`,
  `Adding or removing terms from an equation, keeping both sides balanced of course, to produce a more favorable form to do something with.`,
  `In general, a perfect square is a value that can be represented only by the square of another value. Numerically, an example could be 25, which is exactly 5 squared. \n\nAlgebraically, this involves only a single term, like (x + 2) or (3x - 23), being squared to produce a polynomial that is a perfect square of the term used.`,
  `Remember, keeping the equation balanced!`,
  `A factor is a value shared by every term in the equation, allowing it to be multiplied out to allow the remaining terms to be simplified without the common term. More colloquially known as "taking out."`,
  `A factor is the term that has been factored out. In the case of this example, the factor of the entire equation is 2, since again it can be factored out of every term in the function.`,
  `The coordinate plane we all know, that you can allow you to visualize graphs physically.`,
];

// fetching necessary elements
const alertBox = document.getElementById("customAlertBox");
const alertMessageContainer = document.getElementById("alertMessage");
const closeButton = document.getElementById("close");

// if a box for alert and a close button does exist
if (alertBox && closeButton) {
  // if the close button is clicked - cannot use onclick in HTML as needs to be integrated into the if statement to ensure that close button exists and prevent any errors that were appearing before
  closeButton.addEventListener("click", function () {
    // hiding the explanation textbox when the close button is clicked
    alertBox.style.display = "none";
    // allowing scrolling when pop up has closed
    document.body.classList.remove("no-scroll");
  });

  // for every element fetched above that has the explanation class name/should be able to be clicked and reveal a hidden meaning,
  for (let i = 0; i < explanationElements.length; i++) {
    // if each of them are clicked - cannot use onclick as needs to exist inside for loop to be added to every element efficiently, not individually which will take a longer time/is more inefficient
    explanationElements[i].addEventListener("click", function () {
      // fetching the content from the array defined above that corresponds to the button clicked, and then add it to the alert pop-up message
      alertMessageContainer.innerText = explanationArray[i];
      // allowing the new text to sit with the other elements/not be hidden like the "none" display value used to
      alertBox.style.display = "block";
      // preventing scrolling when pop up is open
      document.body.classList.add("no-scroll");
    });
  }
}

// ----------------- logic for computation page -----------------

// fetching necessary elements
const selectElement = document.getElementById("form-select");
const standardDiv = document.getElementById("standard-div");
const vertexDiv = document.getElementById("vertex-div");
const factoredDiv = document.getElementById("factored-div");
const solveButton = document.getElementById("solve-button");

const solutionsDiv = document.getElementById("solutions-div");
const stepsDiv = document.getElementById("steps-div");
const otherResultsHeader = document.getElementById("other-results");

// Desmos Graphing Calculator API taken from their website (http://desmos.com/api/v1.12/docs/index.html)
const calcElement = document.getElementById("calculator");
let calculator = null;

// if the element does exist on the page - prevent crashing
if (calcElement) {
  // use the API to add to this calculator object the graphing calculator that the element needs to display the tool
  calculator = Desmos.GraphingCalculator(calcElement, {
    expressions: false, // hiding the desmos sidebar to force users to use my code elements to graph functions instead of just desmos
  });
}

// if the element needed to choose the needed form is present on the page
if (selectElement) {
  // cannot use onclick as needs to exist inside if statement to ensure that the select element to handle changing on can actually be handled
  selectElement.addEventListener("change", (event) => {
    if (event.target.value === "standard") {
      // showing the standard form div if selected value is standard form
      standardDiv.hidden = false;
      vertexDiv.hidden = true;
      factoredDiv.hidden = true;
      solveButton.hidden = false;
    } else if (event.target.value === "vertex") {
      // showing the vertex form div if selected value is vertex form
      standardDiv.hidden = true;
      vertexDiv.hidden = false;
      factoredDiv.hidden = true;
      solveButton.hidden = false;
    } else if (event.target.value === "factored") {
      // showing the factored form div if selected value is factored form
      standardDiv.hidden = true;
      vertexDiv.hidden = true;
      factoredDiv.hidden = false;
      solveButton.hidden = false;
    } else {
      // showing nothing if nothing has been selected yet
      standardDiv.hidden = true;
      vertexDiv.hidden = true;
      factoredDiv.hidden = true;
      solveButton.hidden = true;
    }
  });
}

// using addEventListener instead of onclick in html code as need to only allow clicks when there is a solveButton and calculator object - was bugging out before when this condition wasn't there, so had to change the logic slightly
if (solveButton && calculator) {
  solveButton.addEventListener("click", () => {
    let latexString = "";

    // making sure the header that shows users the solutions to their entered quadratic is hidden
    otherResultsHeader.hidden = false;

    // if the selected form was standard form,
    if (selectElement.value === "standard") {
      // fetching the a value entered into the input field that corresponds to the a value of the quadratic function
      let a = parseFloat(document.getElementById("input-a").value);

      // if the value is empty/not a number or 0, since an a value of 0 would make the function not a quadratic,
      if (isNaN(a) || a === 0) {
        // alert the user to change it
        alert("Please enter a valid number, and not 0.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // fetching the b value entered into the input field that corresponds to the b value of the quadratic function
      let b = parseFloat(document.getElementById("input-b").value);

      // if the value is empty/not a number,
      if (isNaN(b)) {
        // alert the user to change it
        alert("Please enter a valid number.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // fetching the c value entered into the input field that corresponds to the c value of the quadratic function
      let c = parseFloat(document.getElementById("input-c").value);

      // if the value is empty/not a number,
      if (isNaN(c)) {
        // alert the user to change it
        alert("Please enter a valid number.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // creating a string by substituting the entered terms for this standard form of a quadratic, to simply plug into Desmos later with their API and see it graphed
      latexString = `y = ${a}x^2 + (${b})x + (${c})`;

      // calculating the discriminant to determine if there is no solutiona and changing the explanation accordingly
      let discriminant = Math.pow(b, 2) - 4 * a * c;

      // if the discriminant is positive or 0/there are real solutions,
      if (discriminant >= 0) {
        // find each of the solutions using the quadratic formula
        let solution1 = (-b + Math.sqrt(Math.pow(b, 2) - 4 * a * c)) / (2 * a);
        let solution2 = (-b - Math.sqrt(Math.pow(b, 2) - 4 * a * c)) / (2 * a);

        // if the solutions are not equal to each other/two distinct solutions
        if (solution1 !== solution2) {
          // pattern to round to 4 decimal places in javascript, taken from this article (https://www.peterlunch.com/snippets/javascript-round)
          solution1 = Math.round(solution1 * 10000) / 10000;
          solution2 = Math.round(solution2 * 10000) / 10000;

          // set the elements that display the solutions and steps to solve the quadratic to users based on the explanation page accordingly
          solutionsDiv.textContent = `x = ${solution1}, x = ${solution2}`;
          stepsDiv.innerText = `Since this quadratic is in standard form, we can find the solutions using the quadratic formula. 
          \nRemember that the quadratic formula is x = (-b ± √(b^2 - 4ac)) / 2a, where in this case as you inputted above, a = ${a}, b = ${b}, and c = ${c}. Therefore, 
          \nx = (-${b} ± √((${b})^2 - 4(${a})(${c}))) / 2(${a}) \nx = (-${b} ± √(${discriminant})) / ${2 * a} 
          \nSimplifying, this gets us that x = ${solution1} and x = ${solution2}. `;
          // otherwise if the solutions are equal to each other/only one solution,
        } else {
          // pattern to round to 4 decimal places in javascript, taken from this article (https://www.peterlunch.com/snippets/javascript-round)
          solution1 = Math.round(solution1 * 10000) / 10000;

          // set the elements that display the solution and steps to solve the quadratic to users based on the explanation page accordingly
          solutionsDiv.textContent = `Solution: x = ${solution1}`;
          stepsDiv.innerText = `Since this quadratic is in standard form, we can find the solutions using the quadratic formula. 
          \nRemember that the quadratic formula is x = (-b ± √(b^2 - 4ac)) / 2a, where in this case as you inputted above, a = ${a}, b = ${b}, and c = ${c}. Therefore, 
          \nx = (-${b} ± √((${b})^2 - 4(${a})(${c}))) / 2(${a}) \nx = (-${b} ± √(${discriminant})) / ${2 * a} 
          \nSimplifying, this gets us that x = ${solution1} and x = ${solution2}, or just that x = ${solution1}. `;
        }
        // otherwise if the discriminant was negative/no real zeroes,
      } else {
        // set the elements that display that there are no solutions to the quadratic to users based on the explanation page accordingly
        solutionsDiv.textContent = `No real solutions`;
        stepsDiv.innerText = `Since this quadratic is in standard form, we can determine that there are no real solutions by looking at the discriminant of the quadratic. 
        \nRemember that the discriminant is the inside of the quadratic formula, or b^2 - 4ac, where in this case as you inputted above, a = ${a}, b = ${b}, and c = ${c}. Therefore, the discriminant is 
        \n(${b})^2 - 4(${a})(${c}) = \n${Math.pow(b, 2)} - ${4 * a * c} = \n${discriminant} 
        \nClearly, the discriminant is less than 0, and as we know that means that there cannot be any real solutions to this quadratic. `;
      }
    }
    // otherwise if the selected form was vertex form,
    else if (selectElement.value === "vertex") {
      // fetching the a value entered into the input field that corresponds to the a value of the quadratic function's vertex form
      let a = parseFloat(document.getElementById("vertex-a").value);

      // if the value is empty/not a number or 0, since an a value of 0 would make the function not a quadratic,
      if (isNaN(a) || a === 0) {
        // alert the user to change it
        alert("Please enter a valid number, and not 0.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // fetching the h value entered into the input field that corresponds to the h value of the quadratic function's vertex form
      let h = parseFloat(document.getElementById("vertex-h").value);

      // if the value is empty/not a number,
      if (isNaN(h)) {
        // alert the user to change it
        alert("Please enter a valid number.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // fetching the k value entered into the input field that corresponds to the k value of the quadratic function's vertex form
      let k = parseFloat(document.getElementById("vertex-k").value);

      // if the value is empty/not a number,
      if (isNaN(k)) {
        // alert the user to change it
        alert("Please enter a valid number.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // creating a string by substituting the entered terms for this vertex form of a quadratic, to simply plug into Desmos later with their API and see it graphed
      latexString = `y = ${a}(x - (${h}))^2 + (${k})`;

      // calculating the equivalent of the discriminant for a vertex form quadratic function to determine if there are solutions to the quadratic to change the explanations accordingly
      let check = (-1 * k) / a;

      // if the value to check is greater than or equal to 0/solutions do exist to the quadratic,
      if (check >= 0) {
        // find the solutions using their corresponding mathematic formulas for vertex form
        let solution1 = h + Math.sqrt((-1 * k) / a);
        let solution2 = h - Math.sqrt((-1 * k) / a);

        // if the solutions are not equal to each other/two distinct solutions
        if (solution1 !== solution2) {
          // pattern to round to 4 decimal places in javascript, taken from this article (https://www.peterlunch.com/snippets/javascript-round)
          solution1 = Math.round(solution1 * 10000) / 10000;
          solution2 = Math.round(solution2 * 10000) / 10000;

          // set the elements that display the solutions and steps to solve the quadratic to users based on the explanation page accordingly
          solutionsDiv.textContent = `x = ${solution1}, x = ${solution2}`;
          stepsDiv.innerText = `Since this quadratic is in vertex form, y = a(x - h)^2 + k, we can solve for the x-intercepts by setting y = 0 and isolating x. \nWith your inputs of a = ${a}, h = ${h}, and k = ${k}, our equation becomes: 
          \n0 = ${a}(x - (${h}))^2 + (${k}) 
          \nFirst, subtract ${k} from both sides and divide by ${a} to isolate the squared term: \n(x - (${h}))^2 = ${-k} / ${a} = ${Math.round(check * 10000) / 10000} \nNext, take the square root of both sides (remembering to include ±): \nx - (${h}) = ±√(${Math.round(check * 10000) / 10000}) \nFinally, add ${h} to both sides to get x by itself: \nx = ${h} ± ${Math.round(Math.sqrt(check) * 10000) / 10000} 
          \nSimplifying, this gives us two solutions: x = ${solution1} and x = ${solution2}.`;
          // otherwise if the solutions are equal to each other/only one solution,
        } else {
          // pattern to round to 4 decimal places in javascript, taken from this article (https://www.peterlunch.com/snippets/javascript-round)
          solution1 = Math.round(solution1 * 10000) / 10000;

          // set the elements that display the solution and steps to solve the quadratic to users based on the explanation page accordingly
          solutionsDiv.textContent = `Solution: x = ${solution1}`;
          stepsDiv.innerText = `Since this quadratic is in vertex form, y = a(x - h)^2 + k, we can solve for the x-intercepts by setting y = 0 and isolating x. \nWith your inputs of a = ${a}, h = ${h}, and k = ${k}, our equation becomes: 
          \n0 = ${a}(x - (${h}))^2 + (${k}) 
          \nNotice that k = 0, which means the vertex sits right on the x-axis! Dividing both sides by ${a} gives us: \n(x - (${h}))^2 = 0 
          \nTaking the square root of both sides leaves us with x - (${h}) = 0. Adding ${h} to both sides gives us our single solution: x = ${solution1}.`;
        }
        // otherwise if the value to check was negative/no real zeroes,
      } else {
        // set the elements that display that there are no solutions to the quadratic to users based on the explanation page accordingly
        solutionsDiv.textContent = `No real solutions`;
        stepsDiv.innerText = `Since this quadratic is in vertex form, y = a(x - h)^2 + k, we can solve for the x-intercepts by setting y = 0 and isolating x. \nWith your inputs of a = ${a}, h = ${h}, and k = ${k}, our equation becomes: \n0 = ${a}(x - (${h}))^2 + (${k}) 
        \nFirst, subtract ${k} from both sides and divide by ${a} to isolate the squared term: \n(x - (${h}))^2 = ${-k} / ${a} = ${Math.round(check * 10000) / 10000} 
        \nTo keep going, we would need to take the square root of ${Math.round(check * 10000) / 10000}. However, because this number is negative, we cannot take its real square root! Therefore, there are no real solutions to this quadratic.`;
      }
      // otherwise if the selected form was standard form,
    } else if (selectElement.value === "factored") {
      // fetching the a value entered into the input field that corresponds to the a value of the quadratic function's factored form
      let a = parseFloat(document.getElementById("factored-a").value);

      // if the value is empty/not a number or 0, since an a value of 0 would make the function not a quadratic,
      if (isNaN(a) || a === 0) {
        // alert the user to change it
        alert("Please enter a valid number, and not 0.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // fetching the p value entered into the input field that corresponds to the p value of the quadratic function's factored form
      let p = parseFloat(document.getElementById("factored-p").value);

      // if the value is empty/not a number,
      if (isNaN(p)) {
        // alert the user to change it
        alert("Please enter a valid number.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // fetching the q value entered into the input field that corresponds to the q value of the quadratic function's factored form
      let q = parseFloat(document.getElementById("factored-q").value);

      // if the value is empty/not a number,
      if (isNaN(q)) {
        // alert the user to change it
        alert("Please enter a valid number.");
        return; // the return statement prevents the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      // creating a string by substituting the entered terms for this factored form of a quadratic, to simply plug into Desmos later with their API and see it graphed
      latexString = `y = ${a}(x - (${p}))(x - (${q}))`;

      // if the two entered roots are the different,
      if (p !== q) {
        // set the elements that display that there are two different solutions that can be found from the factored form equation based on the explanation page accordingly
        solutionsDiv.textContent = `x = ${p}, x = ${q}`;
        stepsDiv.innerText = `Since this quadratic is in factored form, y = a(x - p)(x - q), finding the solutions is the easiest! \nWe set y = 0 to find the x-intercepts: \n0 = ${a}(x - (${p}))(x - (${q})) 
        \nBy the Zero Product Property, if terms multiply together to equal 0, at least one of those factors must equal 0. Since a = ${a} is not 0, we set each of the other two factors equal to 0: \nx - (${p}) = 0   and   x - (${q}) = 0 
        \nSolving each mini-equation gives us our two solutions: x = ${p} and x = ${q}.`;
        // otherwise if the two entered roots are the same,
      } else {
        // set the elements that display that there is only one solution that can be found from the factored form equation based on the explanation page accordingly
        solutionsDiv.textContent = `Solution: x = ${p}`;
        stepsDiv.innerText = `Since this quadratic is in factored form, y = a(x - p)(x - q), finding the solutions is the easiest! \nWe set y = 0 to find the x-intercepts: \n0 = ${a}(x - (${p}))(x - (${q})) 
        \nNotice that both factors are identical here because p and q are both ${p}! 
        \nBy the Zero Product Property, we set that repeated factor equal to 0: \nx - (${p}) = 0 
        \nAdding ${p} to both sides gives us just one unique solution: x = ${p}.`;
      }
    }

    // if the built latex string/equation from the user's input exists,
    if (latexString) {
      // pass the equation into the Desmos Graphing Calculator using the Desmos API outlined here (http://desmos.com/api/v1.12/docs/index.html) to show the graph on screen
      calculator.setExpression({
        id: "quadratic-graph",
        latex: latexString,
        color: Desmos.Colors.BLUE,
      });
    }
  });
}

// ----------------- logic for practice page -----------------

// ----------------- helper functions used for both quiz types -----------------

// function to generate random integer using random number generator formatting from AP Computer Science A - no integer type-casting, so Math.floor() to round down like a truncated integer
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// function used to find the greatest common factor of two numbers, to ensure that the a and b values might not be easily factorable to create harder problems when called - inspiration taken from Medium article (https://javascript.plainenglish.io/javascript-program-to-find-the-gcd-of-two-numbers-2526ed95a2cb),
function gcf(a, b) {
  // starts off the currently largest found gcf to be 1 as always
  let gcf = 1;

  // for every value from 1 up to the minimum of the two numbers that we need to find the gcf of, since the larger value cannot be a factor of the smaller value,
  for (let i = 1; i <= Math.min(a, b); i++) {
    // if both a and b are divisible by the value currently being iterated over/i,
    if (a % i === 0 && b % i === 0) {
      // the new gcf is i
      gcf = i;
    }
  }

  // return the greatest found gcf value following the loop above
  return gcf;
}

// function based completely off of logic learnt in AP Computer Science A to extract the decimal value from an inputted fractional value by the user
function parseFractionalInput(input) {
  // if a slash/fraction sign has been included in the response,
  if (input.indexOf("/") >= 0) {
    // get the index in the input string of the slash
    const slashIndex = input.indexOf("/");

    // get the part of the string leading up to/before the slash
    const part1 = input.substring(0, slashIndex);
    // get the part of the string going from/after the slash
    const part2 = input.substring(slashIndex + 1);

    // return the division of the decimal values of each part
    return parseFloat(part1) / parseFloat(part2);
  }

  // otherwise if no slash was found, return the decimal version of the entered input
  return parseFloat(input);
}

// ----------------- logic for finding solutions quiz -----------------

// function to create and format quadratics problem based on passed in difficulty level, by generating roots and solving backwards using mathematic formulas and relationships to write out the full compressed standard form equation
function createProblem(difficulty) {
  // initializing necessary variables to be updated later
  let a;
  let b;
  let c;
  let root1;
  let root2;

  // if the chosen difficulty level is mild/simple,
  if (difficulty === "mild") {
    // set the a value to 1 for simplicity
    a = 1;
    // generate two random roots in the range of values from 1-6
    root1 = getRandomInt(1, 6);
    root2 = getRandomInt(1, 6);

    // using vieta's formulas to find the values of b and c for the quadratic's standard form to display to users
    b = -1 * (root1 + root2);
    c = root1 * root2;
    // otherwise if the chosen difficulty level is medium/slightly more difficulty,
  } else if (difficulty === "medium") {
    // sill keep the a value at 1 for simplicity
    a = 1;
    // generate two random roots in a wider random range of values from -9-9, including negative roots
    root1 = getRandomInt(-9, 9);
    root2 = getRandomInt(-9, 9);

    // using vieta's formulas to find the values of b and c for the quadratic's standard form to display to users
    b = -1 * (root1 + root2);
    c = root1 * root2;
    // otherwise if the chosen difficulty level is spicy/more difficult,
  } else if (difficulty === "spicy") {
    // basing the rest of the logic in this section off the general formula (p*x - num1)(x - num2) for one fractional root

    // generating the values of p and num1 as described above
    let p = getRandomInt(2, 4);
    let num1 = getRandomInt(-9, 9);

    // while num1 is either 0/doesn't exist or is not coprime with the p value/is factorable by p,
    while (num1 === 0 || gcf(p, num1) !== 1) {
      // keep generating a num1 value until both conditions are satisfied
      num1 = getRandomInt(-9, 9);
    }

    // generating the value of num2 as described above, with no need to use the above while loop like for num1 as not trying to make num2 a fractional root
    let num2 = getRandomInt(-9, 9);

    // a term after expanding is p * 1 = p
    a = p;
    // b term after expanding is - (num2 * p + num1)
    b = -1 * (num2 * p + num1);
    // c term after expanding is num1 * num2
    c = num1 * num2;

    // finding the values of the roots for the above equation
    root1 = num1 / p; // zero product property on the first term of the equation above
    root2 = num2; // zero product property on the second term of the equation above
    // otherwise if the chosen difficulty level is hardcore/much more difficult,
  } else if (difficulty === "hardcore") {
    // basing the rest of the logic in this section off the general formula (p*x - num1)(q*x - num2) for two fractional roots

    // generating the values of p and num1, and q and num2 as described above, with num1 and num2 being generated in a wider range of values as well
    let p = getRandomInt(3, 7);
    let q = getRandomInt(3, 7);
    let num1 = getRandomInt(-12, 12);
    let num2 = getRandomInt(-12, 12);

    // while num1 is either 0/doesn't exist or is not coprime with the p value/is factorable by p,
    while (num1 === 0 || gcf(p, num1) !== 1) {
      // keep generating a num1 value until both conditions are satisfied
      num1 = getRandomInt(-12, 12);
    }

    // while num2 is either 0/doesn't exist or is not coprime with the q value/is factorable by q,
    while (num2 === 0 || gcf(q, num2) !== 1) {
      // keep generating a num2 value until both conditions are satisfied
      num2 = getRandomInt(-12, 12);
    }

    // a term after expanding is p * q
    a = p * q;
    // b term after expanding is - (num2 * p + num1 * q)
    b = -1 * (num2 * p + num1 * q);
    // c term after expanding is num1 * num2
    c = num1 * num2;

    // finding the values of the roots for the above equation
    root1 = num1 / p; // zero product property on the first term of the equation above
    root2 = num2 / q; // zero product property on the second term of the equation above
  }

  // generating the terms for the standard form of the quadratic

  let aTerm;
  // defaulting to empty in case value is 0
  let bTerm = "";
  let cTerm = "";

  // if the a term is 1,
  if (a === 1) {
    // no coefficient in front of the a term
    aTerm = "x² ";
  } else {
    // otherwise, include the coefficient in front of the a term
    aTerm = `${a}x² `;
  }

  // if the b term is 1,
  if (b === 1) {
    // no coefficient in front of the b term
    bTerm = "+ x ";
  } else if (b === -1) {
    // otherwise if the b term is -1, include a negative sign in front of the b term
    bTerm = "- x ";
  } else if (b > 0) {
    // otherwise if the b term is greater than 0 but not equal to 1, include the positive coefficient in front of the b term
    bTerm = `+ ${b}x `;
  } else if (b < 0) {
    // otherwise if the b term is less than 0 but not equal to -1, include the negative coefficient in front of the b term
    bTerm = `- ${Math.abs(b)}x `; // using absolute value as already including the negative sign with the minus symbol in front of the term
  }

  // if the c term is positive,
  if (c > 0) {
    // add the c term
    cTerm = `+ ${c}`;
  } else if (c < 0) {
    // otherwise if the c term is negative, subtract the c term
    cTerm = `- ${Math.abs(c)}`; // using absolute value as already including the negative sign with the minus symbol in front of the term
  }

  // formatting the display equation to look correct together
  const equation = `${aTerm}${bTerm}${cTerm} = 0`;

  // initializing variable to hold the roots to return
  let returnRoots;

  // rounding each root to 4 decimal places as instructed for the user to correctly validate/check the answers
  root1 = Math.round(root1 * 10000) / 10000;
  root2 = Math.round(root2 * 10000) / 10000;

  // returning roots in ascending order/sorted to easily check answers after each question
  // if the first root is larger than the second root,
  if (root1 > root2) {
    // return the second root, then the first root
    returnRoots = [root2, root1];
  } else {
    // otherwise if the second root is larger than or equal to the first root, return the first root then the scond root
    returnRoots = [root1, root2];
  }

  // returning for the question the necessary problem equation and its solution roots in a dictionary to be accessed via indices while checking answers
  return {
    equation,
    roots: returnRoots,
  };
}

// global state variables to keep track of everything happening with the user
let currentQuestions = []; // stores the current questions appearing for the user in their generated quiz
let userResponses = []; // stores what the user types for each question as their corresponding answer
let currentIndex = 0; // stores what question number the user is on - allows to get content for this question, and each of the questions surrounding it

// fetching necessary elements
const startButton = document.getElementById("start-button");
const numQuestionsField = document.getElementById("num-questions");
const difficultyChoice = document.getElementById("difficulty");
const timedCheck = document.getElementById("timed");

const practiceInputSection = document.getElementById("practice-input-section");
const quizContainer = document.getElementById("quiz-container");
const navButtons = document.getElementById("nav-buttons");
const resultsArea = document.getElementById("results-area");

const progressDisplay = document.getElementById("progress-display");
const currentQuestionArea = document.getElementById("current-question-area");

const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const submitButton = document.getElementById("submit-button");
const timerDisplay = document.getElementById("timer-display");

// function called with onclick in start button to start the finding solutions quiz
function startQuiz() {
  // getting necessary values to use from input fields declared above
  const numQuestions = parseInt(numQuestionsField.value);
  const difficultyLevel = difficultyChoice.value;
  const isTimed = timedCheck.checked;

  // if the chosen difficulty level still needs to be chosen,
  if (difficultyLevel === "choose") {
    // alert the user to choose a difficulty level
    alert("Please select a difficulty level first!");
    return; // the return statement prevents the rest of the program from executing, and thus stopping startQuiz() from continuing
  }

  // if the entered number of question is empty/doesn't exist or is 0/negative,
  if (isNaN(numQuestions) || numQuestions < 1) {
    // alert the user to fix it
    alert("Please enter a question number at least 1.");
    return; // the return statement prevents the rest of the program from executing, and thus stopping startQuiz() from continuing
  }

  // resetting global state of quiz once new quiz has started to clear progress from a past quiz
  currentQuestions = [];
  userResponses = [];
  currentIndex = 0;
  score = 0;
  resultsHTML = "";

  // for loop to create new questions for the user, then line up questions and answer dictionaries together to correspond to each other to allow users to easily enter their answers and check them for accuracy
  for (let i = 0; i < numQuestions; i++) {
    // every time the loop runs, generate a new question at the entered difficulty level,
    currentQuestions[i] = createProblem(difficultyLevel);
    // then, add to the responses the user has entered empty slots to fill in with the user's answers to each question
    userResponses[i] = { root1: "", root2: "" };
  }

  // changing GUI for users to interact with and see quiz
  practiceInputSection.hidden = true; // getting rid of the section where users can enter questions once quiz has started
  quizContainer.hidden = false; // showing the container where the actual quiz will be held
  resultsArea.innerHTML = ""; // results area initially is blank to be filled with html formatted content later

  // if the user has selected for the quiz to be timed,
  if (isTimed) {
    // show the timer
    timerDisplay.hidden = false;
    // start a new quiz timer for this particular quiz, giving 30 seconds per question when the quiz is timed
    startQuizTimer(50 * numQuestions);
  }

  // show the first question to the user
  showQuestion();
}

// function to show the current question the user is on in their carousel, and if the user might have already entered answers that have been saved to reshow again when the user returns back to the question
function showQuestion() {
  // fetch the current problem and any saved answers for the corresponding problem
  const problem = currentQuestions[currentIndex];
  const savedAnswer = userResponses[currentIndex];

  // set the display of the number of questions the user has gone through accordingly to what question is being shown - adding 1 to the current question index to make the problem number shown a number instead of zero-indexed
  progressDisplay.textContent = `Question ${currentIndex + 1} of ${currentQuestions.length}`;

  // setting the text with html to allow for formatting and input fields - if there is a saved answer for each root/input field, show it as the default value once the current question area loads
  currentQuestionArea.innerHTML = `
    <p class="very-small-size">Find the roots (x-intercepts) of: <strong>${problem.equation}</strong></p>
    <label class="very-small-size">x₁ = </label>
    <input id="current-root1" class="very-small-size" style="width: 60px;" value="${savedAnswer.root1}" />
    <label class="very-small-size">x₂ = </label>
    <input id="current-root2" class="very-small-size" style="width: 60px;" value="${savedAnswer.root2}" />
  `;

  // if the user is at the first question,
  if (currentIndex === 0) {
    // hiding previous button on first question as doesn't make sense to have negative questions/be able to go back before the first question
    previousButton.hidden = true;
  } else {
    previousButton.hidden = false;
  }

  // if the user is at the very last question,
  if (currentIndex === currentQuestions.length - 1) {
    // showing the submit button instead of the next button on the last question
    nextButton.hidden = true;
    submitButton.hidden = false;
  } else {
    nextButton.hidden = false;
    submitButton.hidden = true;
  }
}

// function to save the inputted answers to the current question before loading in a new question for the user
function saveCurrentAnswer() {
  // fetching the fields from the innerHTML of currentQuestionArea
  const root1Input = document.getElementById("current-root1");
  const root2Input = document.getElementById("current-root2");

  // if both roots have been inputted,
  if (root1Input && root2Input) {
    // save them like before in a dictionary to fetch again when showing the same question again or checking the entered answers
    userResponses[currentIndex] = {
      root1: root1Input.value,
      root2: root2Input.value,
    };
  }
}

// previous button navigation functions - cannot use onclick as uses methods defined in javascript file
previousButton.addEventListener("click", () => {
  saveCurrentAnswer(); // save the current answer to the current question before moving

  // if there are still questions to go back to,
  if (currentIndex > 0) {
    // go to the previous question/index
    currentIndex--;
    showQuestion(); // show corresponding question
  }
});

// next button navigation functions - cannot use onclick as uses methods defined in javascript file
nextButton.addEventListener("click", () => {
  saveCurrentAnswer(); // save the current answer to the current question before moving

  // if there are still questions to forward to,
  if (currentIndex < currentQuestions.length - 1) {
    // go to the next question/index
    currentIndex++;
    showQuestion(); // show corresponding question
  }
});

// resetting the current score of the user and the HTML code that shows their results and how many/which questions they got right/wrong when grading this newly taken quiz
let score = 0;
let resultsHTML = "";

// function to grade answers when submit button is pressed or time has run out - passed in parameter of outOfTime determines if the gradeQuiz method has been called by the user voluntarily clicking the submit button before time has run out, or if time has run out to change actions accordingly
function gradeQuiz(outOfTime) {
  saveCurrentAnswer(); // saving current answer immediately so that can update unanswered questions alert message when current question is answered

  // if the method was called not because the user ran out of time on their quiz,
  if (!outOfTime) {
    // initialize/declare variables to count the number of unanswered questions
    let unansweredCount = 0;
    let unansweredQuestions = "";

    // for every equation generated and stored in the global questions array for this past quiz,
    for (let i = 0; i < currentQuestions.length; i++) {
      // if either of the inputted roots by the user is empty/doesn't exist - trim method removes all leading and ending spaces, ensuring that just entering a single space doesn't count as an answer,
      if (
        userResponses[i].root1.trim() === "" ||
        userResponses[i].root2.trim() === ""
      ) {
        // add one to the number of unanswered questions the user has
        unansweredCount++;

        // if conditional block to format to display to users which questions hae been unanswered, as whether or not to add a comma before the question number
        if (unansweredCount > 1) {
          unansweredQuestions += ", " + (i + 1); // adding one to convert the zero-indexed indices of the questions being iterated over in the array/list into their actual question numbers
        } else {
          unansweredQuestions += i + 1; // adding one to convert the zero-indexed indices of the questions being iterated over in the array/list into their actual question numbers
        }
      }
    }

    // if unanswered questions were found,
    if (unansweredCount > 0) {
      // alert the user to answer their missing questions
      alert(
        `Try to answer all the questions! You are missing answers to question(s) ${unansweredQuestions}.`,
      );

      return; // preventing rest of grading logic from happening until all questions are answered
    }
  }

  // hiding all the quiz related elements after grading to bring up the results elements instead
  currentQuestionArea.hidden = true;
  progressDisplay.hidden = true;
  navButtons.hidden = true;
  timerDisplay.hidden = true;

  // clearing the timer running in the background up to this point using logic outlined in this w3schools page (https://www.w3schools.com/js/js_timers.asp)
  clearTimeout(timerId);

  // for loop that runs through/iterates over every generated problem to check each of the users answers/inputs for the problem being iterated over
  for (let i = 0; i < currentQuestions.length; i++) {
    // passing the current problem and its corresponding index to the checkAnswer method to check the corresponding answer
    checkAnswer(currentQuestions[i], i);
  }

  // adding to the results area the necessary header with the score, and the built results html created below to display the correct and wrong inputted answers to questions as necessary - location.reload() reolads the practice page when clicked, allowing for users to return back to the creating a new quiz page if they want to quiz themselves again on this topic
  resultsArea.innerHTML = `<h3 class="medium-small-size">You got ${score} out of ${currentQuestions.length}!</h3>
    ${resultsHTML}
    <br />

    <button onclick="location.reload()" class="small-size" style="margin-bottom: 15px;">New Quiz</button>
  `; // inline css used on the new quiz button to add more margin/spacing under the button to separate it from the quiz container borders
}

// function to check the answer to the passed in problem and index - relying on the for loop used above to use this function on every problem generated in the list to check each of their answers
function checkAnswer(problem, index) {
  // save the current answer to the current last question just in case before checking the answers
  saveCurrentAnswer();

  // getting the entered solutions by the user, rounding them to 4 decimal places as instructed to validate accuracy of their solutions
  const gottenRoot1 =
    Math.round(parseFractionalInput(userResponses[index].root1) * 10000) /
    10000;
  const gottenRoot2 =
    Math.round(parseFractionalInput(userResponses[index].root2) * 10000) /
    10000;

  // initializing the variable to store the roots returned and inputted by the user
  let returnRoots;

  // sorting the roots in ascending order to match with sorting of answers to each problem in making them above to ensure that each entered root is being correctly cross-checked against the corresponding solution
  if (gottenRoot1 > gottenRoot2) {
    returnRoots = [gottenRoot2, gottenRoot1];
  } else {
    returnRoots = [gottenRoot1, gottenRoot2];
  }

  // for each question as iterated via the above for loop,

  // set the current default state of the result to the question to showing that the answer was wrong
  let isCorrect = false;
  let color = "red";
  // adding to the incorrect message the user's responses and the correct responses
  let message = `Incorrect! Yours: ${userResponses[index].root1}, ${userResponses[index].root2} | Correct: ${problem.roots[0]}, ${problem.roots[1]}`;

  // on the other hand, if both answers are correct
  if (
    returnRoots[0] === problem.roots[0] &&
    returnRoots[1] === problem.roots[1]
  ) {
    // set the state of this question to having been answered correctly
    isCorrect = true;
  }

  // if the question now was correctly answered,
  if (isCorrect) {
    score++; // add 1 to the score
    color = "green"; // green text color for celebration
    message = "Correct!"; // message telling the user they got the question correct
  }

  // adding to the HTML code to display to users the message as well as the problem number and actual problem in the necessary color to convey the accuracy of the answer
  resultsHTML += `
    <p class="very-small-size" style="color: ${color};">
      ${index + 1}. ${problem.equation} | ${message}
    </p>
  `;
}

// stores unique identification for the started timer in the start timer method to allow for using the clearTimeout method to end the corresponding timer with this identification
let timerId;

// timer function with timeout logic from w3schools and custom counting logic just in seconds that runs until remaining time is 0, then stops (https://www.w3schools.com/js/js_timers.asp)
function startQuizTimer(durationInSeconds) {
  // copying the value of the passed in duration for the timer in seconds to a new variable for better programming practice
  let timeRemaining = durationInSeconds;
  // initializing variable to store whether or not the displayed seconds remaining needs a leading 0
  let firstDigitSeconds;

  // method defined within the quiz timer method that calculates the time remaining and changes the HTML's display and styling to display it, then decreasing the time closer to 0
  function tick() {
    const minutes = Math.floor(timeRemaining / 60); // number of minutes remaining is integer division of seconds remaining by 60
    const seconds = timeRemaining % 60; // remainder is leftover seconds that cannot be converted to minutes

    // if the number of seconds is less than 10/should have a 0 in the units digit (formatting),
    if (seconds < 10) {
      // add a 0 in the units digit
      firstDigitSeconds = "0";
    } else {
      // otherwise no need for the 0
      firstDigitSeconds = "";
    }

    // show on the dispaly showing the time remaining the number of calulating minutes, seconds and if there needs to be a 0 or not as described above
    timerDisplay.textContent = `${minutes}:${firstDigitSeconds}${seconds}`;

    // if there is 30 seconds remaining,
    if (timeRemaining <= 30) {
      // set the timer to a red color to alert the users that time is running out on their quiz
      timerDisplay.style.color = "red";
    }

    // once time runs out/hits 0,
    if (timeRemaining <= 0) {
      gradeQuiz(true); // automatically submit/grade when time runs out - passing in true to prevent prompting answering unanswered questions logic since the user didn't have time to do it

      return; // breaking the cycle of continuing to tick/decreas the remaining time on the timer as time is up
    }

    // decreasing the time remaining on the timer by 1
    timeRemaining--;
    timerId = setTimeout(tick, 1000); // using setTimeout method to run tick method for 1000 ms/1 sec until the next decrease to the time remaining
  }

  tick(); // start ticking the timer down immediately
}

// ----------------- logic for finding vertex quiz -----------------

// NOTE - the logic for this finding vertex quiz is practically identical to that of the finding solutions quiz, however the only main logic that differs between the two is the create vertex problem logic defined below that will be commented, while the rest is based on the same logic and thus very similar comments

// function to create and format quadratics problem based on passed in difficulty level, by generating x and y coordinates of vertices and solving backwards using mathematic formulas and relationships to write out the full compressed vertex form or standard form equation
function createVertexProblem(difficulty) {
  // initializing necessary variables to be updated later
  let a;
  let h;
  let k;
  let b;
  let c;

  let aTerm;
  let bTerm;
  let cTerm;
  let middleTerm;
  let endTerm;
  let equation;

  // if the chosen difficulty level is given/finding the vertex in vertex form,
  if (difficulty === "given") {
    // generate a random a value in the range of values from -9-9
    a = getRandomInt(-9, 9);

    // while a continually is generated to be 0,
    while (a === 0) {
      // keep generating a again until it becomes a different value - cannot have an a term with a value of 0 as then the function no longer has a degree of 2/is quadratic
      a = getRandomInt(-9, 9);
    }

    // randomly generating the x and y coordinates of the vertex for the quadratic function in the range of values from -25-25
    h = getRandomInt(-25, 25);
    k = getRandomInt(-25, 25);

    // generating the terms for the vertex form of the quadratic

    // if the a term is 1,
    if (a === 1) {
      // no need to write anything in for the a term
      aTerm = "";
    } else if (a === -1) {
      // otherwise if the a term is -1 specifically, only add a negative sign with no inclusion of the 1
      aTerm = "-";
    } else {
      // otherwise, include the coefficient as the entire a term
      aTerm = `${a}`;
    }

    // building h and k values using their appropriate places in vertex form
    if (h > 0) {
      middleTerm = `(x - ${h})²`;
    } else if (h < 0) {
      middleTerm = `(x + ${Math.abs(h)})²`;
    } else {
      middleTerm = `x²`;
    }

    if (k > 0) {
      endTerm = ` + ${k}`;
    } else if (k < 0) {
      endTerm = ` - ${Math.abs(k)}`;
    } else {
      endTerm = "";
    }

    // formatting the display equation to look correct together
    equation = `f(x) = ${aTerm}${middleTerm}${endTerm}`;
  }
  // otherwise, if the user chose the difficulty to find the vertex from a quadratic in written in standard form,
  else if (difficulty === "find") {
    // using the same standard form generation logic as the spicy difficulty level of the finding vertex practice quiz

    // basing the rest of the logic in this section off the general formula (p*x - num1)(x - num2) for one fractional root

    // generating the values of p and num1 as described above
    let p = getRandomInt(2, 4);
    let num1 = getRandomInt(-9, 9);

    // while num1 is either 0/doesn't exist or is not coprime with the p value/is factorable by p,
    while (num1 === 0 || gcf(p, num1) !== 1) {
      // keep generating a num1 value until both conditions are satisfied
      num1 = getRandomInt(-9, 9);
    }

    // generating the value of num2 as described above, with no need to use the above while loop like for num1 as not trying to make num2 a fractional root
    let num2 = getRandomInt(-9, 9);

    // a term after expanding is p * 1 = p
    a = p;
    // b term after expanding is - (num2 * p + num1)
    b = -1 * (num2 * p + num1);
    // c term after expanding is num1 * num2
    c = num1 * num2;

    // formatting the a, b and c terms accordingly to their values
    if (a === 1) {
      aTerm = "x² ";
    } else {
      aTerm = `${a}x² `;
    }

    if (b === 1) {
      bTerm = "+ x ";
    } else if (b === -1) {
      bTerm = "- x ";
    } else if (b > 0) {
      bTerm = `+ ${b}x `;
    } else if (b < 0) {
      bTerm = `- ${Math.abs(b)}x `;
    }

    if (c > 0) {
      cTerm = `+ ${c}`;
    } else if (c < 0) {
      cTerm = `- ${Math.abs(c)}`;
    }

    // formatting the display equation to look correct together
    equation = `f(x) = ${aTerm}${bTerm}${cTerm}`;

    // finding the x and y coordinates of the vertex using the standard form to vertex formulas
    h = (-1 * b) / (2 * a);
    k = c - (b * b) / (4 * a);
  }

  // returning for the question the necessary problem equation and its vertex in a dictionary to be accessed via indices while checking answers
  return {
    equation,
    hValue: h,
    kValue: k,
  };
}

// global state variables to keep track of everything happening with the user
let currentQuestionsVertex = []; // stores the current questions appearing for the user in their generated quiz
let userResponsesVertex = []; // stores what the user types for each question as their corresponding answer
let currentIndexVertex = 0; // stores what question number the user is on - allows to get content for this question, and each of the questions surrounding it

const startButtonVertex = document.getElementById("start-button-vertex");
const numQuestionsFieldVertex = document.getElementById("num-questions-vertex");
const difficultyChoiceVertex = document.getElementById("difficulty-vertex");
const timedCheckVertex = document.getElementById("timed-vertex");

const practiceInputSectionVertex = document.getElementById(
  "practice-input-section-vertex",
);
const quizContainerVertex = document.getElementById("quiz-container-vertex");
const navButtonsVertex = document.getElementById("nav-buttons-vertex");
const resultsAreaVertex = document.getElementById("results-area-vertex");

const progressDisplayVertex = document.getElementById(
  "progress-display-vertex",
);
const currentQuestionAreaVertex = document.getElementById(
  "current-question-area-vertex",
);

const previousButtonVertex = document.getElementById("previous-button-vertex");
const nextButtonVertex = document.getElementById("next-button-vertex");
const submitButtonVertex = document.getElementById("submit-button-vertex");
const timerDisplayVertex = document.getElementById("timer-display-vertex");

// function called with onclick in start button to start the finding vertex quiz
function startVertexQuiz() {
  // getting necessary values to use from input fields declared above
  const numQuestions = parseInt(numQuestionsFieldVertex.value);
  const difficultyLevel = difficultyChoiceVertex.value;
  const isTimed = timedCheckVertex.checked;

  if (difficultyLevel === "choose") {
    alert("Please select a difficulty level first!");
    return; // stopping startVertexQuiz() from running
  }

  if (isNaN(numQuestions) || numQuestions < 1) {
    alert("Please enter a question number at least 1.");
    return;
  }

  // resetting global state of quiz when new quiz has started
  currentQuestionsVertex = [];
  userResponsesVertex = [];
  currentIndexVertex = 0;
  scoreVertex = 0;
  resultsHTMLVertex = "";

  // for loop to line up questions and answer dictionaries together to correspond to each other
  for (let i = 0; i < numQuestions; i++) {
    currentQuestionsVertex[i] = createVertexProblem(difficultyLevel);
    userResponsesVertex[i] = { hValue: "", kValue: "" }; // empty slots for users answers for each question
  }

  // changing GUI for users to interact with and see quiz
  practiceInputSectionVertex.hidden = true; // getting rid of the section where users can enter questions once quiz has started
  quizContainerVertex.hidden = false;
  resultsAreaVertex.innerHTML = ""; // results area initially is blank to be filled with html formatted content later

  if (isTimed) {
    timerDisplayVertex.hidden = false;
    startVertexQuizTimer(30 * numQuestions); // giving 30 seconds per question when timed
  }

  showVertexQuestion();
}

// function to show the current question the user is on in their carousel, and if the user might have already entered answers that have been saved to reshow again when the user returns back to the question
function showVertexQuestion() {
  const problem = currentQuestionsVertex[currentIndexVertex];
  const savedAnswer = userResponsesVertex[currentIndexVertex];

  progressDisplayVertex.textContent = `Question ${currentIndexVertex + 1} of ${currentQuestionsVertex.length}`;
  // setting the text with html to allow for formatting and input fields - if there is a saved answer for each root/input field, show it as the default value once the current question area loads
  currentQuestionAreaVertex.innerHTML = `
    <p class="very-small-size">Find the vertex of: <strong>${problem.equation}</strong></p>
    <label class="very-small-size">h (x-coordinate) = </label>
    <input id="current-hValue" class="very-small-size" style="width: 60px;" value="${savedAnswer.hValue}" />
    <label class="very-small-size">k (y-coordinate) = </label>
    <input id="current-kValue" class="very-small-size" style="width: 60px;" value="${savedAnswer.kValue}" />
  `;

  // hiding previous button on first question as doesn't make sense to have negative questions
  if (currentIndexVertex === 0) {
    previousButtonVertex.hidden = true;
  } else {
    previousButtonVertex.hidden = false;
  }

  // showing the submit button instead of the next button on the last question
  if (
    currentIndexVertex ===
    currentQuestionsVertex.length - 1
  ) // indices of questions indexed by 1
  {
    nextButtonVertex.hidden = true;
    submitButtonVertex.hidden = false;
  } else {
    nextButtonVertex.hidden = false;
    submitButtonVertex.hidden = true;
  }
}

// function to save the inputted answers to the current question before loading in a new question for the user
function saveCurrentVertexAnswer() {
  // fields from the innerHTML of currentQuestionArea
  const hInput = document.getElementById("current-hValue");
  const kInput = document.getElementById("current-kValue");

  // if both the x and y coordinates of the vertex have been inputted, save them like before in dictionary
  if (hInput && kInput) {
    userResponsesVertex[currentIndexVertex] = {
      hValue: hInput.value,
      kValue: kInput.value,
    };
  }
}

// previous button navigation functions - cannot use onclick as uses methods defined in javascript file
previousButtonVertex.addEventListener("click", () => {
  saveCurrentVertexAnswer(); // save the current answer to the current question before moving

  // if there are still questions to go back to,
  if (currentIndexVertex > 0) {
    // go to the previous question/index
    currentIndexVertex--;
    showVertexQuestion(); // show corresponding question
  }
});

// next button navigation functions - cannot use onclick as uses methods defined in javascript file
nextButtonVertex.addEventListener("click", () => {
  saveCurrentVertexAnswer(); // save the current answer to the current question before moving

  // if there are still questions to forward to,
  if (currentIndexVertex < currentQuestionsVertex.length - 1) {
    // go to the next question/index
    currentIndexVertex++;
    showVertexQuestion(); // show corresponding question
  }
});

let scoreVertex = 0;
let resultsHTMLVertex = "";

// add function to grade answers when submit button is pressed
function gradeVertexQuiz(outOfTime) {
  saveCurrentVertexAnswer(); // saving current answer immediately so that can update unanswered questions alert message when current question is answered

  if (!outOfTime) {
    let unansweredCount = 0;
    let unansweredQuestions = "";

    for (let i = 0; i < currentQuestionsVertex.length; i++) {
      // if either of the inputted roots by the user is empty/doesn't exist - trim method removes all leading and ending spaces, ensuring that just entering a single space doesn't count as an answer
      if (
        userResponsesVertex[i].hValue.trim() === "" ||
        userResponsesVertex[i].kValue.trim() === ""
      ) {
        unansweredCount++;

        if (unansweredCount > 1) {
          unansweredQuestions += ", " + (i + 1);
        } else {
          unansweredQuestions += i + 1;
        }
      }
    }

    if (unansweredCount > 0) {
      alert(
        `Try to answer all the questions! You are missing answers to question(s) ${unansweredQuestions}.`,
      );

      return; // preventing rest of grading logic form happening until all questions are answered
    }
  }

  currentQuestionAreaVertex.hidden = true;
  progressDisplayVertex.hidden = true;
  navButtonsVertex.hidden = true;
  timerDisplayVertex.hidden = true;

  clearTimeout(timerIdVertex);

  // for loop that runs through/iterates over every generated problem to check each of the users answers/inputs for the problem being iterated over
  for (let i = 0; i < currentQuestionsVertex.length; i++) {
    // passing the current problem and its corresponding index to the checkAnswer method to check the corresponding answer
    checkVertexAnswer(currentQuestionsVertex[i], i);
  }

  // location.reload() method reloads the current HTML webpage, as taken from stackoverflow
  resultsAreaVertex.innerHTML = `<h3 class="medium-small-size">You got ${scoreVertex} out of ${currentQuestionsVertex.length}!</h3>
    ${resultsHTMLVertex}
    <br />

    <button onclick="location.reload()" class="small-size" style="margin-bottom: 15px;">New Quiz</button>
  `; // inline css used on the new quiz button to add more margin/spacing under the button to separate it from the quiz container borders
}

// function to check the answer to the passed in problem and index - relying on the for loop used above to use this function on every problem generated in the list to check each of their answers
function checkVertexAnswer(problem, index) {
  saveCurrentVertexAnswer();

  const gottenHValue =
    Math.round(
      parseFractionalInput(userResponsesVertex[index].hValue) * 10000,
    ) / 10000;
  const gottenKValue =
    Math.round(
      parseFractionalInput(userResponsesVertex[index].kValue) * 10000,
    ) / 10000;

  const correctHValue = Math.round(problem.hValue * 10000) / 10000;

  const correctKValue = Math.round(problem.kValue * 10000) / 10000;

  let isCorrect = false;
  let color = "red";
  let message = `Incorrect! Yours: (${userResponsesVertex[index].hValue}, ${userResponsesVertex[index].kValue}) | Correct: (${correctHValue}, ${correctKValue})`;

  if (gottenHValue === correctHValue && gottenKValue === correctKValue) {
    isCorrect = true;
  }

  if (isCorrect) {
    scoreVertex++;
    color = "green";
    message = "Correct!";
  }

  resultsHTMLVertex += `
    <p class="very-small-size" style="color: ${color};">
      ${index + 1}. ${problem.equation} | ${message}
    </p>
  `;
}

let timerIdVertex; // stores unique identification for the started timer in the start timer method to allow for using the clearTimeout method to end the corresponding timer with this identification

// timer function with timeout logic from w3schools and custom counting logic just in seconds that runs until remaining time is 0, then stops (https://www.w3schools.com/js/js_timers.asp)
function startVertexQuizTimer(durationInSeconds) {
  let timeRemaining = durationInSeconds;
  let firstDigitSeconds;

  function tick() {
    const minutes = Math.floor(timeRemaining / 60); // number of minutes remaining is integer division of seconds remaining by 60
    const seconds = timeRemaining % 60; // remainder is leftover seconds that cannot be converted to minutes

    if (seconds < 10) {
      firstDigitSeconds = "0";
    } else {
      firstDigitSeconds = "";
    }

    timerDisplayVertex.textContent = `${minutes}:${firstDigitSeconds}${seconds}`;

    if (timeRemaining <= 30) {
      timerDisplayVertex.style.color = "red";
    }

    if (timeRemaining <= 0) {
      gradeVertexQuiz(true); // automatically submit/grade when time runs out - passing in true to prevent prompting answering unanswered questions logic since the user didn't have time to do it

      return;
    }

    timeRemaining--;
    timerIdVertex = setTimeout(tick, 1000); // using setTimeout method to run tick method for 1000 ms/1 sec until the next decrease to the time remaining
  }

  tick(); // start ticking immediately
}
