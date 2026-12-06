const explanationElements = document.getElementsByClassName("explanation");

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

const alertBox = document.getElementById("customAlertBox");
const alertMessageContainer = document.getElementById("alertMessage");
const closeButton = document.getElementById("close");

if (alertBox && closeButton) {
  // cannot use onclick as needs to be integrated into the if statement to ensure that close button exists and prevent any errors that were appearing before
  closeButton.addEventListener("click", function () {
    // hiding the explanation textbox when the close button is clicked
    alertBox.style.display = "none";
    // allowing scrolling when pop up has closed
    document.body.classList.remove("no-scroll");
  });

  for (let i = 0; i < explanationElements.length; i++) {
    // cannot use onclick as needs to exist inside for loop to be added to every element efficiently, not individually which will take a longer time/is more inefficient
    explanationElements[i].addEventListener("click", function () {
      alertMessageContainer.innerText = explanationArray[i];
      // allowing the new text to sit with the other elements / not be hidden
      alertBox.style.display = "block";
      // preventing scrolling when pop up is open
      document.body.classList.add("no-scroll");
    });
  }
}

const selectElement = document.getElementById("form-select");
const standardDiv = document.getElementById("standard-div");
const vertexDiv = document.getElementById("vertex-div");
const factoredDiv = document.getElementById("factored-div");
const solveButton = document.getElementById("solve-button");

const solutionsDiv = document.getElementById("solutions-div");
const stepsDiv = document.getElementById("steps-div");
const otherResultsHeader = document.getElementById("other-results");

// Desmos Graphing Calculator API taken from their website
const calcElement = document.getElementById("calculator");
let calculator = null;

if (calcElement) {
  calculator = Desmos.GraphingCalculator(calcElement, {
    expressions: false, // hiding the desmos sidebar to force users to use my code elements to graph functions instead of just desmos
  });
}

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

// NOTE - some explanation paragraph text (not code) generated by Google Gemini, wanted to just get a placeholder to make sure everything is working in following section before continuing forward

// using addEventListener instead of onclick in html code as need to only allow clicks when there is a solveButton and calculator object - was bugging out before when this condition wasn't there, so had to change the logic slightly
if (solveButton && calculator) {
  solveButton.addEventListener("click", () => {
    let latexString = "";

    if (selectElement.value === "standard") {
      // parsing the decimal values from the inputs as floats - defaulting each value if they are nan/not a number
      let a = parseFloat(document.getElementById("input-a").value);
      if (isNaN(a) || a === 0) {
        alert("Please enter a valid number, and not 0.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      let b = parseFloat(document.getElementById("input-b").value);
      if (isNaN(b)) {
        alert("Please enter a valid number.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      let c = parseFloat(document.getElementById("input-c").value);
      if (isNaN(c)) {
        alert("Please enter a valid number.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      otherResultsHeader.hidden = false;

      latexString = `y = ${a}x^2 + (${b})x + (${c})`;
      let discriminant = Math.pow(b, 2) - 4 * a * c;

      if (discriminant >= 0) {
        let solution1 = (-b + Math.sqrt(Math.pow(b, 2) - 4 * a * c)) / (2 * a);
        let solution2 = (-b - Math.sqrt(Math.pow(b, 2) - 4 * a * c)) / (2 * a);
        if (solution1 !== solution2) {
          // pattern to round to 4 decimal places in javascript, taken from stack overflow thread
          solution1 = Math.round(solution1 * 10000) / 10000;
          solution2 = Math.round(solution2 * 10000) / 10000;
          solutionsDiv.textContent = `x = ${solution1}, x = ${solution2}`;
          stepsDiv.innerText = `Since this quadratic is in standard form, we can find the solutions using the quadratic formula. 
          \nRemember that the quadratic formula is x = (-b ± √(b^2 - 4ac)) / 2a, where in this case as you inputted above, a = ${a}, b = ${b}, and c = ${c}. Therefore, 
          \nx = (-${b} ± √((${b})^2 - 4(${a})(${c}))) / 2(${a}) \nx = (-${b} ± √(${discriminant})) / ${2 * a} 
          \nSimplifying, this gets us that x = ${solution1} and x = ${solution2}. `;
        } else {
          solution1 = Math.round(solution1 * 10000) / 10000;
          solutionsDiv.textContent = `Solution: x = ${solution1}`;
          stepsDiv.innerText = `Since this quadratic is in standard form, we can find the solutions using the quadratic formula. 
          \nRemember that the quadratic formula is x = (-b ± √(b^2 - 4ac)) / 2a, where in this case as you inputted above, a = ${a}, b = ${b}, and c = ${c}. Therefore, 
          \nx = (-${b} ± √((${b})^2 - 4(${a})(${c}))) / 2(${a}) \nx = (-${b} ± √(${discriminant})) / ${2 * a} 
          \nSimplifying, this gets us that x = ${solution1} and x = ${solution2}, or just that x = ${solution1}. `;
        }
      } else {
        solutionsDiv.textContent = `No real solutions`;
        stepsDiv.innerText = `Since this quadratic is in standard form, we can determine that there are no real solutions by looking at the discriminant of the quadratic. 
        \nRemember that the discriminant is the inside of the quadratic formula, or b^2 - 4ac, where in this case as you inputted above, a = ${a}, b = ${b}, and c = ${c}. Therefore, the discriminant is 
        \n(${b})^2 - 4(${a})(${c}) = \n${Math.pow(b, 2)} - ${4 * a * c} = \n${discriminant} 
        \nClearly, the discriminant is less than 0, and as we know that means that there cannot be any real solutions to this quadratic. `;
      }
    } else if (selectElement.value === "vertex") {
      // parsing the decimal values from the inputs as floats - defaulting each value if they are nan/not a number
      let a = parseFloat(document.getElementById("vertex-a").value);
      if (isNaN(a) || a === 0) {
        alert("Please enter a valid number, and not 0.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      let h = parseFloat(document.getElementById("vertex-h").value);
      if (isNaN(h)) {
        alert("Please enter a valid number.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      let k = parseFloat(document.getElementById("vertex-k").value);
      if (isNaN(k)) {
        alert("Please enter a valid number.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      latexString = `y = ${a}(x - (${h}))^2 + (${k})`;
      let check = (-1 * k) / a;

      if (check >= 0) {
        let solution1 = h + Math.sqrt((-1 * k) / a);
        let solution2 = h - Math.sqrt((-1 * k) / a);
        if (solution1 !== solution2) {
          solution1 = Math.round(solution1 * 10000) / 10000;
          solution2 = Math.round(solution2 * 10000) / 10000;
          solutionsDiv.textContent = `x = ${solution1}, x = ${solution2}`;
          stepsDiv.innerText = `Since this quadratic is in vertex form, y = a(x - h)^2 + k, we can solve for the x-intercepts by setting y = 0 and isolating x. \nWith your inputs of a = ${a}, h = ${h}, and k = ${k}, our equation becomes: 
          \n0 = ${a}(x - (${h}))^2 + (${k}) 
          \nFirst, subtract ${k} from both sides and divide by ${a} to isolate the squared term: \n(x - (${h}))^2 = ${-k} / ${a} = ${Math.round(check * 10000) / 10000} \nNext, take the square root of both sides (remembering to include ±): \nx - (${h}) = ±√(${Math.round(check * 10000) / 10000}) \nFinally, add ${h} to both sides to get x by itself: \nx = ${h} ± ${Math.round(Math.sqrt(check) * 10000) / 10000} 
          \nSimplifying, this gives us two solutions: x = ${solution1} and x = ${solution2}.`;
        } else {
          solution1 = Math.round(solution1 * 10000) / 10000;
          solutionsDiv.textContent = `Solution: x = ${solution1}`;
          stepsDiv.innerText = `Since this quadratic is in vertex form, y = a(x - h)^2 + k, we can solve for the x-intercepts by setting y = 0 and isolating x. \nWith your inputs of a = ${a}, h = ${h}, and k = ${k}, our equation becomes: 
          \n0 = ${a}(x - (${h}))^2 + (${k}) 
          \nNotice that k = 0, which means the vertex sits right on the x-axis! Dividing both sides by ${a} gives us: \n(x - (${h}))^2 = 0 
          \nTaking the square root of both sides leaves us with x - (${h}) = 0. Adding ${h} to both sides gives us our single solution: x = ${solution1}.`;
        }
      } else {
        solutionsDiv.textContent = `No real solutions`;
        stepsDiv.innerText = `Since this quadratic is in vertex form, y = a(x - h)^2 + k, we can solve for the x-intercepts by setting y = 0 and isolating x. \nWith your inputs of a = ${a}, h = ${h}, and k = ${k}, our equation becomes: \n0 = ${a}(x - (${h}))^2 + (${k}) 
        \nFirst, subtract ${k} from both sides and divide by ${a} to isolate the squared term: \n(x - (${h}))^2 = ${-k} / ${a} = ${Math.round(check * 10000) / 10000} 
        \nTo keep going, we would need to take the square root of ${Math.round(check * 10000) / 10000}. However, because this number is negative, we cannot take its real square root! Therefore, there are no real solutions to this quadratic.`;
      }
    } else if (selectElement.value === "factored") {
      // parsing the decimal values from the inputs as floats - defaulting each value if they are nan/not a number
      let a = parseFloat(document.getElementById("factored-a").value);
      if (isNaN(a) || a === 0) {
        alert("Please enter a valid number, and not 0.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      let p = parseFloat(document.getElementById("factored-p").value);
      if (isNaN(p)) {
        alert("Please enter a valid number.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      let q = parseFloat(document.getElementById("factored-q").value);
      if (isNaN(q)) {
        alert("Please enter a valid number.");
        return; // preventing the rest of the program from running when this error is thrown to force users to fix it before continuing
      }

      latexString = `y = ${a}(x - (${p}))(x - (${q}))`;

      if (p !== q) {
        solutionsDiv.textContent = `x = ${p}, x = ${q}`;
        stepsDiv.innerText = `Since this quadratic is in factored form, y = a(x - p)(x - q), finding the solutions is the easiest! \nWe set y = 0 to find the x-intercepts: \n0 = ${a}(x - (${p}))(x - (${q})) 
        \nBy the Zero Product Property, if terms multiply together to equal 0, at least one of those factors must equal 0. Since a = ${a} is not 0, we set each of the other two factors equal to 0: \nx - (${p}) = 0   and   x - (${q}) = 0 
        \nSolving each mini-equation gives us our two solutions: x = ${p} and x = ${q}.`;
      } else {
        solutionsDiv.textContent = `Solution: x = ${p}`;
        stepsDiv.innerText = `Since this quadratic is in factored form, y = a(x - p)(x - q), finding the solutions is the easiest! \nWe set y = 0 to find the x-intercepts: \n0 = ${a}(x - (${p}))(x - (${q})) 
        \nNotice that both factors are identical here because p and q are both ${p}! 
        \nBy the Zero Product Property, we set that repeated factor equal to 0: \nx - (${p}) = 0 
        \nAdding ${p} to both sides gives us just one unique solution: x = ${p}.`;
      }
    }

    // passing in function to desmos via API
    if (latexString) {
      calculator.setExpression({
        id: "quadratic-graph",
        latex: latexString,
        color: Desmos.Colors.BLUE,
      });
    }
  });
}

// finding solutions practice quiz logic

// function to generate random integer using random number generator formatting from AP Computer Science A - no integer type-casting, so Math.floor() to round down like a truncated integer
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// inspiration taken from Medium article, function to find the greatest common factor of two numbers to ensure that the a and b values might not be easily factorable to create harder problems when called
function gcf(a, b) {
  let gcf = 1;

  for (let i = 1; i <= Math.min(a, b); i++) {
    if (a % i === 0 && b % i === 0) {
      gcf = i;
    }
  }

  return gcf;
}

// function to create and format quadratics problem passed on entered difficulty level
function createProblem(difficulty) {
  let a;
  let b;
  let c;
  let root1;
  let root2;

  if (difficulty === "mild") {
    a = 1;
    root1 = getRandomInt(1, 6);
    root2 = getRandomInt(1, 6);
    // vieta's formulas
    b = -1 * (root1 + root2);
    c = root1 * root2;
  } else if (difficulty === "medium") {
    a = 1;
    root1 = getRandomInt(-9, 9);
    root2 = getRandomInt(-9, 9);
    // vieta's formulas
    b = -1 * (root1 + root2);
    c = root1 * root2;
  } else if (difficulty === "spicy") {
    // equation (p*x - num1)(x - num2) for one fractional root
    let p = getRandomInt(2, 4);
    let num1 = getRandomInt(-9, 9);

    while (num1 === 0 || gcf(p, num1) !== 1) {
      // need to be coprime and cannot be 0 as then no fractional root
      num1 = getRandomInt(-9, 9);
    }

    let num2 = getRandomInt(-9, 9);

    // a term after expanding = p * 1 = p
    a = p;
    // b term after expanding = - (num2 * p + num1)
    b = -1 * (num2 * p + num1);
    // c term after expanding = num1 * num2
    c = num1 * num2;

    root1 = num1 / p; // zero product property on the first term of the equation above
    root2 = num2; // zero product property on the second term of the equation above
  } else if (difficulty === "hardcore") {
    // equation (p*x - num1)(q*x - num2) for two fractional roots
    let p = getRandomInt(3, 7);
    let q = getRandomInt(3, 7);
    let num1 = getRandomInt(-12, 12);
    let num2 = getRandomInt(-12, 12);

    while (num1 === 0 || gcf(p, num1) !== 1) {
      // need to be coprime and cannot be 0 as then no fractional root
      num1 = getRandomInt(-12, 12);
    }

    while (num2 === 0 || gcf(q, num2) !== 1) {
      // need to be coprime and cannot be 0 as then no fractional root
      num2 = getRandomInt(-12, 12);
    }

    // a term after expanding = p * q
    a = p * q;
    // b term after expanding = - (num2 * p + num1 * q)
    b = -1 * (num2 * p + num1 * q);
    // c term after expanding = num1 * num2
    c = num1 * num2;

    root1 = num1 / p;
    root2 = num2 / q;
  }

  let aTerm;
  // defaulting to empty in case value is 0
  let bTerm = "";
  let cTerm = "";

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

  // formatting equation to display to look correct
  const equation = `${aTerm}${bTerm}${cTerm} = 0`;

  let returnRoots;

  // rounding to 4 decimal places as instructed for the user
  root1 = Math.round(root1 * 10000) / 10000;
  root2 = Math.round(root2 * 10000) / 10000;

  // returning roots in ascending order/sorted to easily check answers after each question
  if (root1 > root2) {
    returnRoots = [root2, root1];
  } else {
    returnRoots = [root1, root2];
  }

  // returning for the question the necessary proble equation and its solution roots in a dictionary to be accessed via indices while checking answers
  return {
    equation,
    roots: returnRoots,
  };
}

// global state variables to keep track of everything happening with the user
let currentQuestions = []; // stores the current questions appearing for the user in their generated quiz
let userResponses = []; // stores what the user types for each question as their corresponding answer
let currentIndex = 0; // stores what question number the user is on - allows to get content for this question, and each of the questions surrounding it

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

// function called with on click in start button
function startQuiz() {
  // getting necessary values to use from input fields declared above
  const numQuestions = parseInt(numQuestionsField.value);
  const difficultyLevel = difficultyChoice.value;
  const isTimed = timedCheck.checked;

  if (difficultyLevel === "choose") {
    alert("Please select a difficulty level first!");
    return; // stopping startQuiz() from running
  }

  if (isNaN(numQuestions) || numQuestions < 1) {
    alert("Please enter a question number at least 1.");
    return;
  }

  // resetting global state of quiz when new quiz has started
  currentQuestions = [];
  userResponses = [];
  currentIndex = 0;
  score = 0;
  resultsHTML = "";

  // for loop to line up questions and answer dictionaries together to correspond to each other
  for (let i = 0; i < numQuestions; i++) {
    currentQuestions[i] = createProblem(difficultyLevel);
    userResponses[i] = { root1: "", root2: "" }; // empty slots for users answers for each question
  }

  // changing GUI for users to interact with and see quis
  practiceInputSection.hidden = true; // getting rid of the section where users can enter questions once quiz has started
  quizContainer.hidden = false;
  resultsArea.innerHTML = ""; // results area initially is blank to be filled with html formatted content later

  if (isTimed) {
    timerDisplay.hidden = false;
    startQuizTimer(30 * numQuestions); // giving 30 seconds per question when timed
  }

  showQuestion();
}

// function to show the question and if there are corresponding already inputted answers for the user
function showQuestion() {
  const problem = currentQuestions[currentIndex];
  const savedAnswer = userResponses[currentIndex];

  progressDisplay.textContent = `Question ${currentIndex + 1} of ${currentQuestions.length}`;
  // setting the text with html to allow for formatting and input fields - if there is a saved answer for each root/input field, show it as the default value once the current question area loads
  currentQuestionArea.innerHTML = `
    <p class="very-small-size">Find the roots (x-intercepts) of: <strong>${problem.equation}</strong></p>
    <label class="very-small-size">x₁ = </label>
    <input id="current-root1" class="very-small-size" style="width: 60px;" value="${savedAnswer.root1}" />
    <label class="very-small-size">x₂ = </label>
    <input id="current-root2" class="very-small-size" style="width: 60px;" value="${savedAnswer.root2}" />
  `;

  // hiding previous button on first question as doesn't make sense to have negative questions
  if (currentIndex === 0) {
    previousButton.hidden = true;
  } else {
    previousButton.hidden = false;
  }

  // showing the submit button instead of the next button on the last question
  if (
    currentIndex ===
    currentQuestions.length - 1
  ) // indices of questions indexed by 1
  {
    nextButton.hidden = true;
    submitButton.hidden = false;
  } else {
    nextButton.hidden = false;
    submitButton.hidden = true;
  }
}

// function to save the current inputted answers before going to new question
function saveCurrentAnswer() {
  // fields from the innerHTML of currentQuestionArea
  const root1Input = document.getElementById("current-root1");
  const root2Input = document.getElementById("current-root2");

  // if both roots have been inputted, save them like before in dictionary
  if (root1Input && root2Input) {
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

let score = 0;
let resultsHTML = "";

// add function to grade answers when submit button is pressed
function gradeQuiz(outOfTime) {
  saveCurrentAnswer(); // saving current answer immediately so that can update unanswered questions alert message when current question is answered

  if (!outOfTime) {
    let unansweredCount = 0;
    let unansweredQuestions = "";

    for (let i = 0; i < currentQuestions.length; i++) {
      if (userResponses[i].root1 === "" || userResponses[i].root2 === "") {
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
        `Try to answer all the questions! Missing question(s) at ${unansweredQuestions}`,
      );

      return; // preventing rest of grading logic form happening until all questions are answered
    }
  }

  currentQuestionArea.hidden = true;
  progressDisplay.hidden = true;
  navButtons.hidden = true;
  timerDisplay.hidden = true;

  clearTimeout(timerId);

  // for each loop functionality taken from w3schools - runs through every problem and its corresponding index in the currentQuestions list to call the function to check each of their answers for each problem being iterated over using the loop
  currentQuestions.forEach((problem, i) => checkAnswer(problem, i));

  // location.reload() method reloads the current HTML webpage, as taken from stackoverflow
  resultsArea.innerHTML = `<h3 class="medium-small-size">You got ${score} out of ${currentQuestions.length}!</h3>
    ${resultsHTML}
    <br />

    <button onclick="location.reload()" class="small-size">New Quiz</button>
  `;
}

function parseFractionalInput(input) {
  if (input.indexOf("/") >= 0) {
    const slashIndex = input.indexOf("/");
    const part1 = input.substring(0, slashIndex);
    const part2 = input.substring(slashIndex + 1);

    return parseFloat(part1) / parseFloat(part2);
  }

  return parseFloat(input);
}

function checkAnswer(problem, index) {
  saveCurrentAnswer();

  const gottenRoot1 =
    Math.round(parseFractionalInput(userResponses[index].root1) * 10000) /
    10000;
  const gottenRoot2 =
    Math.round(parseFractionalInput(userResponses[index].root2) * 10000) /
    10000;

  let returnRoots;

  // sorting roots to match with sorting of answers to each problem in making them above
  if (gottenRoot1 > gottenRoot2) {
    returnRoots = [gottenRoot2, gottenRoot1];
  } else {
    returnRoots = [gottenRoot1, gottenRoot2];
  }

  let isCorrect = false;
  let color = "red";
  let message = `Incorrect! Yours: ${userResponses[index].root1}, ${userResponses[index].root2} | Correct: ${problem.roots[0]}, ${problem.roots[1]}`;

  if (
    returnRoots[0] === problem.roots[0] &&
    returnRoots[1] === problem.roots[1]
  ) {
    isCorrect = true;
  }

  if (isCorrect) {
    score++;
    color = "green";
    message = "Correct!";
  }

  resultsHTML += `
    <p class="very-small-size" style="color: ${color};">
      ${index + 1}. ${problem.equation} | ${message}
    </p>
  `;
}

let timerId; // stores unique identification for the started timer in the start timer method to allow for using the clearTimeout method to end the corresponding timer with this identification

// custom timer function that runs until remaining time is 0, then stops
function startQuizTimer(durationInSeconds) {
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

    timerDisplay.textContent = `${minutes}:${firstDigitSeconds}${seconds}`;

    if (timeRemaining <= 30) {
      timerDisplay.style.color = "red";
    }

    if (timeRemaining <= 0) {
      gradeQuiz(true); // automatically submit/grade when time runs out - passing in true to prevent prompting answering unanswered questions logic since the user didn't have time to do it

      return;
    }

    timeRemaining--;
    timerId = setTimeout(tick, 1000); // using setTimeout method to run tick method for 1000 ms/1 sec until the next decrease to the time remaining
  }

  tick(); // start ticking immediately
}

// finding vertex practice version

function createVertexProblem(difficulty) {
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

  if (difficulty === "given") {
    a = getRandomInt(-9, 9);

    while (a === 0) {
      a = getRandomInt(-9, 9);
    }

    h = getRandomInt(-25, 25);
    k = getRandomInt(-25, 25);

    if (a === 1) {
      aTerm = "";
    } else if (a === -1) {
      aTerm = "-";
    } else {
      aTerm = `${a}`;
    }

    // vertex form formula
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

    equation = `f(x) = ${aTerm}${middleTerm}${endTerm}`;
  } else if (difficulty === "find") {
    // equation (p*x - num1)(x - num2) for one fractional root
    let p = getRandomInt(2, 4);
    let num1 = getRandomInt(-9, 9);

    while (num1 === 0 || gcf(p, num1) !== 1) {
      // need to be coprime and cannot be 0 as then no fractional root
      num1 = getRandomInt(-9, 9);
    }

    let num2 = getRandomInt(-9, 9);

    // a term after expanding = p * 1 = p
    a = p;
    // b term after expanding = - (num2 * p + num1)
    b = -1 * (num2 * p + num1);
    // c term after expanding = num1 * num2
    c = num1 * num2;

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

    equation = `f(x) = ${aTerm}${bTerm}${cTerm}`;

    // standard form vertex formulas
    h = (-1 * b) / (2 * a);
    k = c - (b * b) / (4 * a);
  }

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

// function called with on click in start button
function startVertexQuiz() {
  // getting necessary values to use from input fields declared above
  const numQuestions = parseInt(numQuestionsFieldVertex.value);
  const difficultyLevel = difficultyChoiceVertex.value;
  const isTimed = timedCheckVertex.checked;

  if (difficultyLevel === "choose") {
    alert("Please select a difficulty level first!");
    return; // stopping startQuiz() from running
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

  // changing GUI for users to interact with and see quis
  practiceInputSectionVertex.hidden = true; // getting rid of the section where users can enter questions once quiz has started
  quizContainerVertex.hidden = false;
  resultsAreaVertex.innerHTML = ""; // results area initially is blank to be filled with html formatted content later

  if (isTimed) {
    timerDisplayVertex.hidden = false;
    startVertexQuizTimer(20 * numQuestions); // giving 20 seconds per question when timed
  }

  showVertexQuestion();
}

// function to show the question and if there are corresponding already inputted answers for the user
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

// function to save the current inputted answers before going to new question
function saveCurrentVertexAnswer() {
  // fields from the innerHTML of currentQuestionArea
  const hInput = document.getElementById("current-hValue");
  const kInput = document.getElementById("current-kValue");

  // if both roots have been inputted, save them like before in dictionary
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
      if (
        userResponsesVertex[i].hValue === "" ||
        userResponsesVertex[i].kValue === ""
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
        `Try to answer all the questions! Missing question(s) at ${unansweredQuestions}`,
      );

      return; // preventing rest of grading logic form happening until all questions are answered
    }
  }

  currentQuestionAreaVertex.hidden = true;
  progressDisplayVertex.hidden = true;
  navButtonsVertex.hidden = true;
  timerDisplayVertex.hidden = true;

  clearTimeout(timerIdVertex);

  // for each loop functionality taken from w3schools - runs through every problem and its corresponding index in the currentQuestions list to call the function to check each of their answers for each problem being iterated over using the loop
  currentQuestionsVertex.forEach((problem, i) => checkVertexAnswer(problem, i));

  // location.reload() method reloads the current HTML webpage, as taken from stackoverflow
  resultsAreaVertex.innerHTML = `<h3 class="medium-small-size">You got ${scoreVertex} out of ${currentQuestionsVertex.length}!</h3>
    ${resultsHTMLVertex}
    <br />

    <button onclick="location.reload()" class="small-size">New Quiz</button>
  `;
}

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

// custom timer function that runs until remaining time is 0, then stops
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
