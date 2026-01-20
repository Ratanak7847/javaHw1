// 1️⃣ Alert function
function showAlert() {
  alert("Hello! This is my first JavaScript alert.");
}

// 2️⃣ Addition function
function addition(num1, num2, num3) {
  return num1 + num2 + num3;
}

// Button helper for addition
function doAddition() {
  let result = addition(10, 20, 30);
  alert("Addition result: " + result);
}

// 3️⃣ Pass / Fail function
function pass_fail(score) {
  let result;

  if (score < 60) {
    result = "Fail";
  } else {
    result = "Pass";
  }

  return result;
}

// Button helper for pass/fail
function checkPassFail() {
  let score = 75; // change this value to test
  alert("Score: " + score + " → " + pass_fail(score));
}


let imageIndex = 0;

function changeImage(imageNumber) {
    var imageElement = document.getElementById('carousel-image');
    
    // Change the image based on the button clicked
    if (imageNumber === 1) {
        imageElement.src = 'https://static0.srcdn.com/wordpress/wp-content/uploads/2020/09/Luffy-One-Piece.jpg';  // Replace with your copied image URL
    } else if (imageNumber === 2) {
        imageElement.src = 'https://preview.redd.it/describe-zoro-in-a-way-only-one-piece-fans-can-understand-v0-5k3h3zqxzrlf1.jpeg?width=640&crop=smart&auto=webp&s=ad451f20d390268b0617c12d839ceb36ad0a0ac5';  // Replace with your copied image URL
    } else if (imageNumber === 3) {
        imageElement.src = 'https://jetex.id/blog/wp-content/uploads/2024/10/image4-2.jpg';  // Replace with your copied image URL
    } else if (imageNumber === 4) {
        imageElement.src = 'https://static0.srcdn.com/wordpress/wp-content/uploads/2025/02/one-piece-ace-death-legacy.jpg?w=1200&h=675&fit=crop';  // Replace with your copied image URL
    }
}


