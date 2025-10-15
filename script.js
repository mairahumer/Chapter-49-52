// 1. Create a signup form and display form data in your web page on submission.

const form = document.getElementById("signupForm");


form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const outputDiv = document.getElementById("output");
    outputDiv.innerHTML = `
        <h3>Signup Data:</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Password:</strong> ${password}</p>
      `;
});

//  2. Suppose in your webpage there is content area in which you have entered your item details, but user can only see
// some details on first look. When user clicks on “Read more” button, full detail of that particular item will be
// displayed.

 const btn = document.getElementById("readMoreBtn");
    const dots = document.getElementById("dots");
    const moreText = document.getElementById("moreText");
    btn.addEventListener("click", function() {

      if (moreText.style.display === "none") {
        moreText.style.display = "inline";
        dots.style.display = "none";
        btn.textContent = "Read less";
      } 
    
      else {
        moreText.style.display = "none";
        dots.style.display = "inline";
        btn.textContent = "Read more";
      }
    });