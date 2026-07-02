var msg = document.getElementById("message");

function get(id){
  return document.getElementById(id);
}
//s//
function togglePass(id){
  var p = get(id);
  p.type = p.type === "password" ? "text" : "password";
}

//B//
get("show-signup").onclick = () => togglePass("signup-password");
get("show-login").onclick = () => togglePass("login-password");

j
get("signup-btn").onclick = function(){
  var name = get("name").value;
  var email = get("signup-email").value;
  var pass = get("signup-password").value;
//e
  if(!name || !email || !pass){
    msg.innerText = "Fill all fields";
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("password", pass);

  msg.innerText = "Signup done";
  get("signup-box").style.display = "none";
  get("login-box").style.display = "block";
};


get("go-login-btn").onclick = () => {
  get("signup-box").style.display = "none";
  get("login-box").style.display = "block";
  msg.innerText = "";
};


get("login-btn").onclick = function(){
  var email = get("login-email").value;
  var pass = get("login-password").value;

  msg.innerText =
    (email === localStorage.getItem("email") &&
     pass === localStorage.getItem("password"))
    ? "Login successful"
    : "Wrong email or password";
};