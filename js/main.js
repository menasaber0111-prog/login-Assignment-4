function createAccount(){
  var formReg = document.querySelector('#registerForm');
  if (formReg) {
    var userName = document.querySelector('#username');
    var userEmail = document.querySelector('#useremail');
    var userPass = document.querySelector('#userpassword');
    var errorMsg = document.querySelector('#error');
    var success = document.querySelector('#success');

    var formList = localStorage.getItem('userInfo') 
                    ? JSON.parse(localStorage.getItem('userInfo')) 
                    : [];

    formReg.addEventListener('submit', function(e) {
      e.preventDefault();

      if (userName.value === "" || userEmail.value === "" || userPass.value === "") {
        errorMsg.innerText = "All fields are required!";
        return;
      }

      var exists = formList.find(u => u.email === userEmail.value);
      if (exists) {
        errorMsg.innerText = "Email already registered!";
        return;
      }

      var userData = {
        name: userName.value,
        email: userEmail.value,
        password: userPass.value
      };

      formList.push(userData);
      localStorage.setItem('userInfo', JSON.stringify(formList));

     success.classList.remove("d-none");
success.innerText = "✅ Success! Account Created.";
setTimeout(() => {
  window.location.href = "login.html";
}, 2000);

    });
  }
}


// ---------  show home
function showHome() {
  var welcomeMsg = document.querySelector('#welcome');
  var logoutBtn = document.querySelector('#logout');

  if (welcomeMsg && logoutBtn) {
    var currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) {
     
      window.location.href = "login.html";
    } else {

      welcomeMsg.innerText = "Welcome " + currentUser.name + " 👋";
    }

    logoutBtn.addEventListener('click', function () {
      localStorage.removeItem('currentUser');
      window.location.href = "login.html";
    });
  }
}


// -----------login
function login(){
  var loginForm = document.querySelector('#loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();

      var loginEmail = document.querySelector('#loginEmail').value.trim();
      var loginPassword = document.querySelector('#loginPassword').value.trim();

      var userLoginData = JSON.parse(localStorage.getItem('userInfo')) || [];
      var currentUser = userLoginData.find(u => u.email === loginEmail && u.password === loginPassword);

      if (currentUser) {
      
        localStorage.setItem('currentUser', JSON.stringify(currentUser)); 
        
       
        window.location.href = "home.html";
      } else {
        document.querySelector('#loginError').innerText = "Invalid email or password!";
      }
    });
  }
}


createAccount();
login();
showHome();