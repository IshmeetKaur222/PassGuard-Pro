const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthMessage = document.getElementById("strengthMessage");
const percentage = document.getElementById("percentage");
const crackTime = document.getElementById("crackTime");
const bar = document.getElementById("bar");
const suggestions = document.getElementById("suggestions");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const meterScore = document.getElementById("meterScore");
const historyBox = document.getElementById("history");
const clearHistoryBtn = document.getElementById("clearHistory");

let passwordHistory =
JSON.parse(localStorage.getItem("passwordHistory")) || [];

loadHistory();

function saveHistory(){
    localStorage.setItem(
        "passwordHistory",
        JSON.stringify(passwordHistory)
    );
}

function loadHistory(){

    historyBox.innerHTML="";

    passwordHistory.forEach(password=>{

        const div=document.createElement("div");

        div.className="history-item";

        div.textContent=password;

        historyBox.appendChild(div);

    });

}

function updateHistory(password){

    if(password==="") return;

    if(passwordHistory.includes(password)) return;

    passwordHistory.unshift(password);

    if(passwordHistory.length>5)
        passwordHistory.pop();

    saveHistory();

    loadHistory();

}

function analyzePassword(){

    const password=passwordInput.value;

    let score=0;

    let tips=[];

    const commonPasswords=[
        "password",
        "123456",
        "qwerty",
        "admin",
        "welcome",
        "letmein",
        "pass123",
        "abc123"
    ];

    const hasLength=password.length>=8;
    const hasUpper=/[A-Z]/.test(password);
    const hasLower=/[a-z]/.test(password);
    const hasNumber=/[0-9]/.test(password);
    const hasSpecial=/[^A-Za-z0-9]/.test(password);

    if(hasLength) score++;
    else tips.push("Use minimum 8 characters");

    if(hasUpper) score++;
    else tips.push("Add uppercase letters");

    if(hasLower) score++;
    else tips.push("Add lowercase letters");

    if(hasNumber) score++;
    else tips.push("Add numbers");

    if(hasSpecial) score++;
    else tips.push("Add special characters");

    if(password.length>=12) score+=0.5;

    if(!commonPasswords.includes(password.toLowerCase()))
        score+=0.5;
    else
        tips.push("Avoid common passwords");

    document.getElementById("length").innerHTML=
        hasLength?"✅ 8+ Characters":"❌ 8+ Characters";

    document.getElementById("upper").innerHTML=
        hasUpper?"✅ Uppercase":"❌ Uppercase";

    document.getElementById("lower").innerHTML=
        hasLower?"✅ Lowercase":"❌ Lowercase";

    document.getElementById("number").innerHTML=
        hasNumber?"✅ Number":"❌ Number";

    document.getElementById("special").innerHTML=
        hasSpecial?"✅ Special":"❌ Special";

    if(password===""){

        strengthMessage.innerHTML="Not Checked";

        percentage.innerHTML="0%";

        meterScore.innerHTML="0%";

        crackTime.innerHTML="-";

        suggestions.innerHTML="";

        bar.style.width="0%";

        return;
    }

    let percent=Math.round((score/6)*100);

    if(percent>100)
        percent=100;

    percentage.innerHTML=percent+"%";

    meterScore.innerHTML=percent+"%";

    bar.style.width=percent+"%";

    if(percent<40){

        strengthMessage.innerHTML="Weak ❌";

        strengthMessage.style.color="#ff4d4d";

        bar.style.background="#ff4d4d";

        crackTime.innerHTML="Few Minutes";

    }

    else if(percent<75){

        strengthMessage.innerHTML="Medium ⚠️";

        strengthMessage.style.color="#ffb300";

        bar.style.background="#ffb300";

        crackTime.innerHTML="Several Months";

    }

    else{

        strengthMessage.innerHTML="Strong ✅";

        strengthMessage.style.color="#22c55e";

        bar.style.background="#22c55e";

        crackTime.innerHTML="Many Years";

    }

    if(tips.length){

        suggestions.innerHTML="<b>Suggestions</b><br>"+tips.join("<br>");

    }

    else{

        suggestions.innerHTML="<b>Excellent Password 🔥</b>";

    }

    updateHistory(password);

}

passwordInput.addEventListener("input",analyzePassword);

togglePassword.addEventListener("click",()=>{

    if(passwordInput.type==="password"){

        passwordInput.type="text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    }

    else{

        passwordInput.type="password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});

generateBtn.addEventListener("click",()=>{

    const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=<>?/";

    let pass="";

    for(let i=0;i<16;i++){

        pass+=chars.charAt(
            Math.floor(Math.random()*chars.length)
        );

    }

    passwordInput.value=pass;

    analyzePassword();

});

copyBtn.addEventListener("click",()=>{

    if(passwordInput.value===""){

        alert("Enter or Generate a Password First");

        return;

    }

    navigator.clipboard.writeText(passwordInput.value);

    copyBtn.innerHTML='<i class="fas fa-check"></i> Copied';

    setTimeout(()=>{

        copyBtn.innerHTML='<i class="fas fa-copy"></i> Copy';

    },1500);

});

clearHistoryBtn.addEventListener("click",()=>{

    passwordHistory=[];

    saveHistory();

    loadHistory();

});

analyzePassword();