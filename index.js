$(document).ready(function() {
  $("#loginForm").validate({
    rules: {
      username: { required: true },
      password: { required: true }
    },
    messages: {
      username: "Please enter your username",
      password: "Please enter your password"
    },
    submitHandler: function(form) {
      const username = $("input[name='username']").val();
      const password = $("input[name='password']").val();

      // Static username & password
      if (username === "admin" && password === "12345") {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "landing.html";
      } else {
        alert("Invalid credentials! Try username: admin, password: 12345");
      }
    }
  });
});
