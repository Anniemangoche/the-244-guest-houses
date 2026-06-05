// Form submission handler
document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const fullName = document.querySelector('input[placeholder="Full Name"]').value;
  const lastName = document.querySelector('input[placeholder="Last Name"]').value;
  
  if (fullName && lastName) {
    console.log(`Registration: ${fullName} ${lastName}`);
    alert(`Welcome ${fullName}!`);
    // Add navigation or further form steps here
  }
});
