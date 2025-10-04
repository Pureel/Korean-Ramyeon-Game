const startpage = document.querySelector("#startpage");
const startpagebtn = document.querySelector("#startpagebtn");
const kitchenpage = document.querySelector("#kitchenpage");
const kitchenbubble = document.querySelector("#kitchenbubble");
const kitchendesc= document.querySelector("#kitchendesc");
const kbtn1 = document.querySelector("#kbtn-1");
const kbtn2 = document.querySelector("#kbtn-2");
const kbtn3 = document.querySelector("#kbtn-3");
const pickmushpage= document.querySelector("#pickmushpage");
const mushrooms= document.querySelector("#mushrooms");
let mu=0;
const scallions= document.querySelector("#scallions");
let sc=0;
const eggs= document.querySelector("#eggs");
let eg=0;
const pork= document.querySelector("#pork");
let po=0;
const oil= document.querySelector("#oil");
let oi=0;
const floatitem= document.querySelector("#floatitem");
const ingimg= document.querySelector("#ingimg");
const pick= document.querySelector("#pick");
const contine= document.querySelector("#continue");
const congingpage= document.querySelector("#congingpage");
const conging= document.querySelector("#conging");
const congingp= document.querySelector("#congingp");
const nextingbtn= document.querySelector("#nextingbtn");
const cookingpage= document.querySelector("#cookingpage");
const loab= document.querySelector(".one");
const loab2= document.querySelector(".two")
const loab3= document.querySelector(".three")
const loab4= document.querySelector(".four")
const loab5= document.querySelector(".five")
const changingText= document.querySelector("#changingtext");
let loamess=["Prepping vegetables...", "Making soup base...", "Cooking noodles...", "Adding toppings...", "Plating up &#x1F60B..."];
let index= 0;
const noodspage= document.querySelector("#noodspage");
const playbtn= document.querySelector("#playbtn");


function startgame (){
    kitchenpage.classList.add("show");
    kitchenbubble.classList.add("show");
    startpage.classList.add("dishow");
    kbtn1.classList.add("donshow");
    kbtn2.classList.add("donshow");
};
function nextkitchendescpage (){
    kitchendesc.innerText= "Great. But first we need ingredients and we only have the noodles, chicken stock and chili pepper. Oh, and some kimchi too. But we'll need a lot more than that for our jjigae ramyeon. We'll need mushrooms, some scallions,some meat and some eggs.";
    kbtn3.innerText= "Oh, so where do we get them?";
    kbtn3.onclick= letsgetingredients
};
function letsgetingredients (){
    kitchendesc.innerText= "We can get the mushrooms in a forest not far from here.";
    kbtn3.innerText="Let's go then";
    kbtn3.onclick= pickmushrooms;
} 

function pickmushrooms(){
    pickmushpage.classList.add("show");
    kitchenpage.classList.remove("show");
}
function paickm(){
    floatitem.classList.remove("show");
    void floatitem.offsetWidth;
    mu += 1;
    mushrooms.innerText= mu;
    floatitem.classList.add("show");
    if (mu>=6 && mu<30){
        ingimg.src= "https://i.ibb.co/rK8r9DXk/Untitled447-20251003235325.png";
        floatitem.innerText= "+3";
        mu += 2;
    }
    else if (mu>30){
        ingimg.src= "https://i.ibb.co/hFN6kWn2/Untitled446-20251003235219.png";
        sc += 1;
        scallions.innerText= sc;
        floatitem.innerText= "+1";
        mu -= 1;
    }
}
function continueToEgg(){
    congingpage.classList.add("show");
    if(mu<25){
       congingp.innerText= "Not enough mushrooms yet. We need about 25. Please go back and pick more.";
       nextingbtn.innerText= "Go back to forest";
       nextingbtn.onclick= goBackToPick;
    }
    else if(mu===25 && sc===5){
        congingp.innerText= "Perfect. We have just as much as we need. Now let's go get our eggs at the town chicken coop\u{1F970}.";
        nextingbtn.innerText= "Let's go";
        nextingbtn.onclick= nextEgg; 
    }
    else if(mu>25){
        congingp.innerText= "Great, we have more than enough. We can use them for vegan bbq in our next episode that's never gonna come \u{1F970}. Let's go get some eggs now at the town chicken coop, shall we?";
        nextingbtn.innerText= "Let's go";
        nextingbtn.onclick= nextEgg;
    }
}
function goBackToPick(){
    congingpage.classList.remove("show");
}

function nextEgg(){
    congingpage.classList.remove("show");
    ingimg.src= "https://i.ibb.co/d0cn40Dg/Untitled432-20250917112847.png";
    pickmushpage.style.backgroundImage= "url('https://i.ibb.co/4gJmPfv7/Untitled443-20251001094109.png')";
    pick.onclick= paicke;
    contine.onclick= continueToPork;
}
function paicke(){
    floatitem.classList.remove("show");
    void floatitem.offsetWidth;
    eg += 1;
    eggs.innerText= eg;
    floatitem.classList.add("show");
    floatitem.innerText= "+1"
}
function continueToPork(){
    congingpage.classList.add("show");
    if(eg<4){
       congingp.innerText= "Not enough eggs yet. We need about 4. Please go back and get more.";
       nextingbtn.innerText= "Go back to coop";
       nextingbtn.onclick= goBackToPick;
    }
    else if(eg===4){
        congingp.innerText= "Perfect. We have just as much as we need. Now, finally, let's get our pork and oil \u{1F970}.";
        nextingbtn.innerText= "Okay";
        nextingbtn.onclick= nextPork; 
    }
    else if(eg>4){
        congingp.innerText= "Great, we have more than enough. We can use them for omelettes in our next episode that's never gonna come cos I'm tired from coding just this game \u{1F970}. Anyways, let's go get some pork now, shall we?";
        nextingbtn.innerText= "Let's go";
        nextingbtn.onclick= nextPork;
    }
} 

function nextPork(){
    congingpage.classList.remove("show");
    ingimg.src= "https://i.ibb.co/fd8vJt8s/Untitled433-20250918110944.png";
    pickmushpage.style.backgroundImage= "url('https://i.ibb.co/mV4DBSMh/Untitled443-20250930202512.png')"
    pick.onclick= paickp;
    contine.onclick= continueToFinK;
}
function paickp(){
    floatitem.classList.remove("show");
    void floatitem.offsetWidth;
    pork.innerText= po;
    po += 1; 
    oil.innerText= oi;
    floatitem.classList.add("show");
    floatitem.innerText= "+1";
    if (po>6){
        ingimg.src="https://i.ibb.co/tGrbfKs/Untitled445-20251001095534.png";
        oi += 1;
        po -= 1;
        oil.innerText= oi;
    }
}
function continueToFinK(){
    congingpage.classList.add("show");
    if(po<4 && oi<3){
       congingp.innerText= "Not enough pork yet. We need about 4 cuts. Please go back and get more...And don't forget the oil!";
       nextingbtn.innerText= "Go back to meat shop";
       nextingbtn.onclick= goBackToPick;
    }
    else if(oi<3){
        congingp.innerText= "Don't forget the oil";
        nextingbtn.innerText= "Go back to meat shop";
        nextingbtn.onclick= goBackToPick;
    }
    else if(po>=4 && oi>=3){
        congingp.innerText= "Great. We have all our ingredients! Now, let's get to cooking \u{1F970}.";
        nextingbtn.innerText= "Yay!";
        nextingbtn.onclick= nextKitchen; 
    }
} 
function nextKitchen(){
    pickmushpage.classList.remove("show");
    congingpage.classList.remove("show");
    cookingpage.classList.add("show");
    loab.classList.add("show");
    loab2.classList.add("show");
    loab3.classList.add("show");
    loab4.classList.add("show");
    loab5.classList.add("show");
    var interval= setInterval(
    function(){
        index++;
        if (index>= loamess.length){
            clearInterval(interval);
        }
        changingText.innerText= loamess[index];
},
2500
);
    setTimeout(function(){
            cookingpage.classList.remove("show");
            noodspage.classList.add("show");
        }, 12500)
}
function playAgain(){
    noodspage.classList.remove("show");
    startpage.classList.remove("dishow");
    kitchendesc.innerText= "Hi 🥰, welcome to my humble kitchen. I'm Yeong Hui and today I'll be teaching you how to make jjigae-style ramyeon."
    kbtn3.innerText= "Okay, I'm excited 😍. Let's go"
    kbtn3.onclick= nextkitchendescpage;
    mu= 0;
    mushrooms.innerText= mu;
    sc=0;
    scallions.innerText= sc;
    eg=0;
    eggs.innerText= eg;
    po=0;
    pork.innerText= po;
    oi=0;
    oil.innerText= oi;
    pickmushpage.style.backgroundImage= "url('https://i.ibb.co/svDSjrLZ/Untitled443-20251001094615.png')";
    ingimg.src= "https://i.ibb.co/Mkdnpw67/Untitled432-20250917112441.png";
    pick.onclick= paickm;
    contine.onclick= continueToEgg;
}


startpagebtn.onclick= startgame;
kbtn3.onclick= nextkitchendescpage;
pick.onclick = paickm;
contine.onclick= continueToEgg;
playbtn.onclick= playAgain