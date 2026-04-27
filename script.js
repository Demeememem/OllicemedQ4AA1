
function validateForm(){
  var errors = document.getElementsByClassName('error');
  for (var i = 0; i < errors.length; i++) {
    errors[i].innerHTML = "";
  }
  document.getElementById('success').innerHTML = "";
  
  var isValid = true;


    //personal info
  if(document.getElementById('name').value == ""){;
    errors[0].innerHTML = "Name required!";
    isValid = false;
  }
  if(document.getElementById('name').value.length < 2){;
    errors[0].innerHTML = "Name must be at least 2 characters long!";
    isValid = false;
  }
  var ssex = document.getElementsByName("sex");
  var sexSelected = false;
  for (var i = 0; i < ssex.length; i++) {
    if (ssex[i].checked) {
      sexSelected = true;
      break;
    }
  }
  if (!sexSelected) {
    errors[2].innerHTML = "Sex required!";
    isValid = false;
  }

  if(document.getElementById('bday').value == ""){;
    errors[1].innerHTML = "Birthdate required!";
    isValid = false;
  }
    var bdayval = document.getElementById("bday").value;
    var bday = new Date(bdayval);
    var today = new Date();
    var threeteen = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
   if (bday > threeteen) {
        errors[1].innerHTML = "You must be 13 or older!";
        isValid = false;
    }
   if(document.getElementById('email').value == ""){;
    errors[3].innerHTML = "Email required!";
    isValid = false;
    }
    var email = document.getElementById("email").value;
    var atPos = email.indexOf("@");
    var dotPos = email.lastIndexOf(".");
    if (atPos < 1 || dotPos < atPos + 2 || dotPos + 2 >= email.length) {
        errors[3].innerHTML = "Please enter a valid email address!";
        isValid = false;
    }


    //account info
    if(document.getElementById('username').value == ""){;
        errors[4].innerHTML = "Username required!";
        isValid = false;
    }
    if(document.getElementById('username').value.length < 6 || document.getElementById('username').value.length > 20){;
        errors[4].innerHTML = "Username must be at least 6-20 characters long!";
        isValid = false;
    }
    //regex for only letters and numbers
    var alphanumeric = /^[a-zA-Z0-9]+$/; 
    if(!alphanumeric.test(document.getElementById('username').value)){
        errors[4].innerHTML = "Username must contain only letters and numbers!";
        isValid = false;
    }

    if(document.getElementById('password').value == ""){;
        errors[5].innerHTML = "Password required!";
        isValid = false;
    }
    var pass = document.getElementById("password").value;
    //helps checks mulitple requirements
    var passR = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/;
    if(!passR.test(pass)){
        errors[5].innerHTML = "Use 10+ chars with upper, lower, and digit.";
        isValid = false;
    }
    if(document.getElementById('cpassword').value == ""){;
        errors[6].innerHTML = "Confirm Password required!";
        isValid = false;
    }
    var cpass = document.getElementById("cpassword").value;
    if(pass !== cpass){
        errors[6].innerHTML = "Passwords do not match!";
        isValid = false;
    }


    //topic questions
    var choices = document.getElementsByName("sq1");
    var choiceSelected = false;
    for (var i = 0; i < choices.length; i++) {
      if (choices[i].selected) {
        choiceSelected = true;
        break;
      }
    }
    if (!choiceSelected) {
      errors[7].innerHTML = "Please select an option!";
      isValid = false;
    }
    var cbox = document.getElementsByName("sq2");
    var cboxChecked = false;
    for (var i = 0; i < cbox.length; i++) {
      if (cbox[i].checked) {
        cboxChecked = true;
        break;
      }
    }
    if (!cboxChecked) {
      errors[8].innerHTML = "Please select at least one option!";
      isValid = false;
    }
    var choices2 = document.getElementsByName("sq3");
    var choice2Selected = false;
    for (var i = 0; i < choices2.length; i++) {
      if (choices2[i].selected) {
        choice2Selected = true;
        break;
      }
    }
    if (!choice2Selected) {
      errors[9].innerHTML = "Please select an option!";
      isValid = false;
    }

    if(isValid==true){
        document.getElementById('success').innerHTML = "Form submitted successfully!";
    }
    return isValid;
}