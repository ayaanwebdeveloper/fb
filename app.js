

function openeye(){
    document.getElementById("password").type = "password"
    document.getElementsByClassName("o") [0].style.display = "none"
    document.getElementsByClassName("n") [0].style.display = "inline"

}
function closeye(){
        document.getElementById("password").type = "text"
    document.getElementsByClassName("n") [0].style.display = "none"
document.getElementsByClassName("o")[0].style.display = "inline"
}

// console.log("Login DATA ===>"+loginData.email)
function login(){
    let loginEmail = document.getElementById("email").value.trim()
    let loginPassword = document.getElementById("password").value.trim()
    let emailPattern =  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if(loginEmail === "" || loginPassword === ""){
        Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please fill in all fields!',
    })
    
    return;
}   
if(!emailPattern.test(loginEmail)){
    Swal.fire({
        icon: 'error',
        title: 'Invalid Email...',
        text: 'Invalid Email Please Enter Correct Email!',
    })
    
    return; 
}


Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Your work has been saved",
    showConfirmButton: false,
    timer: 1500
});
let loginData = {
    email:loginEmail,
    password:loginPassword
}
let userArr = localStorage.getItem(loginData) || []
let store = localStorage.getItem(JSON.stringify(userArr))

let se = localStorage.setItem("loginData",JSON.stringify(loginData))
userArr.push(se)

setTimeout(function (){
  window.location.href = "dashboard.html"  
},2000)




}


   var userData = {
     first : "",
     sur : "",
     birth : "",
     month : "",
     year : "",
     gen : "",   
     email : "",
     password : ""
   }

var a = {}
      var userMaine =""
//   var signFirNames = document.querySelector("#firstname").value
//    var signSurNames = document.querySelector("#surname").value
function SignupHandler() {
    
    let signFirName = document.querySelector("#firstname").value
    let signSurName = document.querySelector("#surname").value
    let signbirth = document.getElementById("date").value
    let signMonth = document.getElementById("month").value
    let signYear = document.getElementById("year").value
    let gender = document.getElementsByName("m")
    let signEmail = document.getElementById("emi").value
    let signPassword = document.getElementById("newpassword").value
    let userName = document.querySelector("useable-name")

userData.first = signFirName
userData.sur = signSurName
userData.birth = signbirth + "-"+signMonth + "-"+signYear
userData.month = signMonth
userData.year = signYear
userData.gen = gender   
userData.email = signEmail
userData.password = signPassword





        // firstNamesignFirName,
        // surNamesignSurName,
        // birthsignbirth + "-"+signMonth + "-"+signYear,
        // monthsignMonth,
        // year:signYear,
        // gen:gender,
        // email:signEmail,
        // password:signPassword
             
    
  
//     for(var i =0;i<gen.length;i++){
// if(gen[i].checked){
//     var sign = gen[i].value
//         console.log(sign)
//     }
// } 

        
   
if(signFirName === "".trim() || signSurName === "".trim() || signbirth === "".trim() || signMonth === "".trim() || signYear === "".trim() || signEmail === "".trim() || signPassword === "".trim()){
    Swal.fire({
        icon: 'error',
        title: 'Fill in all fields...',
        text: 'Please fill in all fields!',
    })
    
    
}

else{
    signArr = localStorage.getItem(userData)  || [] 
    s = localStorage.setItem("signData",JSON.stringify(userData))
     
    signArr.push(s)
    
    Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Your account has been created",
    showConfirmButton: false,
    timer: 1500
});

setTimeout(function (){
    window.location.href = "dashboard.html"  
},2000)

// console.log(signData)
// }
// console.log(signData.firstName + " " + signData.surName)

// userMain.innerHTML = signData.firstName
// console.log(userMain)
}
// JSON.stringify(localStorage.setItem("user Data",userData))
localStorage.setItem("user name",JSON.stringify(userData))
let a = JSON.parse(localStorage.getItem("user name"))
 userMaine = document.querySelector("#main-name")
  userMaine.innerHTML = a.first + " " + a.sur
  console.log(userMaine) 
//  console.log(userMaine)
}


// console.log(userData)
// console.log("ayaan")
// function getSet(a) {
    // console.log(a)
    // let getter = localStorage.getItem(JSON.parse(signData.firstName))
// }                
// getSet(signupHandler)
// let userN = JSON.parse(localStorage.getItem(loginData))
// console.log(userN)
// userMain.innerHTML = signSurNames + " " + signFirNames
// console.log(signupHandler().first)


function post(){
    var post = document.getElementById("post")
    // console.log(post)
    var file = document.getElementById("file");
var preview = document.getElementById("poster-img");
// var desc = document.getElementsById("inp").value;
// console.log(desc.value)
var des = document.getElementsByName("des");
var desc = des[0];

var img = file.files[0]; 
var imgUrl = URL.createObjectURL(img);
console.log(imgUrl)


 post.innerHTML +=` 
 <div class="post-section">
                    <div class="post-profile">
                        <img src="img/abdullah.jpg" alt="" class="post-profile-img">
                        <div class="post-profile-name">
                            <h2 class="post-profile-name-text">Abdullah Faheem</h2>
                            <p class="post-profile-time">5 min ago</p>
                            
                            
                            <p class="post-description">${desc.value}</p>
                            </div>
                            </div>
<div class="post-img-wrapper">
<a href="${imgUrl}"><img src="${imgUrl}" alt="" class="post-image"></a>

          </div> 
          <div class="user-happy">
    <div class="user-like">
<i  data-visualcompletion="css-img" class="x1b0d499 xq8hly8" style="background-image: url(&quot;https://static.xx.fbcdn.net/rsrc.php/v4/yQ/r/xsQQBPUtjdX.png&quot;); background-position: 0px -714px; background-size: auto; width: 20px; height: 20px; background-repeat: no-repeat; display: inline-block; cursor: pointer;"></i>
<p class="like and-manage">Like</p>
    </div>
    <div class="user-like">
      <i data-visualcompletion="css-img" class="x1b0d499 x1d69dk1" style="background-image: url(&quot;https://static.xx.fbcdn.net/rsrc.php/v4/yQ/r/xsQQBPUtjdX.png&quot;); background-position: 0px -588px; background-size: auto; width: 20px; height: 20px; background-repeat: no-repeat; display: inline-block; cursor: pointer;"></i>
      <p class="comment and-manage">Comment</p>
    </div>
    <div class="user-like">
   <i data-visualcompletion="css-img" class="x1b0d499 x1d69dk1" style="background-image: url(&quot;https://static.xx.fbcdn.net/rsrc.php/v4/yQ/r/xsQQBPUtjdX.png&quot;); background-position: 0px -924px; background-size: auto; width: 20px; height: 20px; background-repeat: no-repeat; display: inline-block;cursor: pointer;"></i>
   <p class="Share and-manage">Share</p>
    </div>  
</div>

</div>
 `
}
