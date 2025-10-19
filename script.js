// Simple contact form alert
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for contacting FreshCatch Catfish Farm! We'll get back to you soon.");
  this.reset();
});
