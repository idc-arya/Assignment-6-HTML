function getGreetingPromise() {
  return new Promise((resolve) => {
    resolve("Welcome students to JavaScript Promises!");
  });
}
getGreetingPromise().then((msg) => {
  console.log(msg);
});

let testNum = 10;
const testPromise = new Promise((resolve, reject) => {
  if (testNum === 10) {
    resolve("Operation completed successfully!");
  } else {
    reject("An error occurred during operation.");
  }
});
testPromise
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });

function checkVoterAge(userAge) {
  return new Promise((resolve, reject) => {
    if (userAge >= 18) {
      resolve("Person is eligible to vote");
    } else {
      reject("Person is not eligible to vote");
    }
  });
}
checkVoterAge(20)
  .then((msg) => {
    console.log(msg);
  })
  .catch((err) => {
    console.log(err);
  });

function sumPromise(num1, num2) {
  return new Promise((resolve) => {
    let total = num1 + num2;
    resolve(total);
  });
}
sumPromise(5, 7).then((res) => {
  console.log("Calculated Sum:", res);
});

async function welcomeStudent() {
  return "Welcome to the class!";
}
welcomeStudent().then((msg) => {
  console.log(msg);
});

function fetchAsyncData() {
  return new Promise((resolve) => {
    resolve("Data fetched successfully from source");
  });
}

async function showAsyncData() {
  const result = await fetchAsyncData();
  console.log(result);
}
showAsyncData();

function addNumbersAsync(val1, val2) {
  return new Promise((resolve) => {
    resolve(val1 + val2);
  });
}
async function displayTotal() {
  const answer = await addNumbersAsync(15, 25);
  console.log("Sum:", answer);
}
displayTotal();

function evaluateMarks(score) {
  return new Promise((resolve, reject) => {
    if (score >= 40) {
      resolve("Student Passed");
    } else {
      reject("Student Failed");
    }
  });
}

async function checkStudentResult() {
  try {
    const outcome = await evaluateMarks(45);
    console.log("Result:", outcome);
  } catch (error) {
    console.log("Result:", error);
  }
}
checkStudentResult();
