const form = document.getElementById("loginForm");

form.addEventListener("submit", function (event) {
 
  event.preventDefault();

  const name = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  console.log(name);
  console.log(password);

  if(name == "test" && password == "hej123"){
    window.location.href = "rent.html?namn=" + encodeURIComponent(name);
  }
  else{
    alert("Fel användarnamn eller lösenord");
  }
  
})