$(document).ready(function() {
  $("#registerForm").validate({
    rules: {
      name: { required: true },
      email: { required: true, email: true },
      password: { required: true, minlength: 5 },
      confirm_password: { required: true, equalTo: "[name='password']" }
    },
    messages: {
      name: "Please enter your full name",
      email: "Please enter a valid email address",
      password: {
        required: "Please provide a password",
        minlength: "Password must be at least 5 characters"
      },
      confirm_password: {
        required: "Please confirm your password",
        equalTo: "Passwords do not match"
      }
    },
    submitHandler: function(form) {
      alert("Registration successful!");
      window.location.href = "login.html";
    }
  });
});
