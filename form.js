const form = document.querySelector("#myform");
const user = document.querySelector("#user");
const dob  = document.querySelector("#dob");
const regno = document.querySelector("#regno");
const output = document.querySelector("#output");
form.addEventListener("submit", function(e){
    e.preventDefault();
    output.innerHTML = `<h3>Student Details</h3>
    <p><strong>Name:</strong> ${user.value}</p>
    <p><strong>Date of Birth:</strong> ${dob.value}</p>
    <p><strong>Registration Number:</strong> ${regno.value}</p>
    `;
});
