let theme= document.getElementById("theme");
let page = document.documentElement;

if (document.cookie.includes("theme=")) {
    var mode = document.cookie.split("theme=")[1];
}
else{
    document.cookie = "theme=light; max-age=2592000";
    var mode = document.cookie.split("theme=")[1];
    alert("Bienvenue, c’est votre première visite ! Vous pouvez choisir votre thème en cliquant sur l'icône #Thème# en haut à gauche");
}
page.setAttribute('data-bs-theme', mode);


let changer_theme = function(){
    let light = (mode === 'light');
    if(light){
        page.setAttribute('data-bs-theme', "dark");
        theme.textContent = '🌙';
        mode = 'dark';
    }
    else{
        page.setAttribute('data-bs-theme', 'light');
        theme.textContent = '☀️';
        mode = 'light';
    }
    document.cookie = "theme=" + mode + "; max-age=2592000";
}

theme.addEventListener("click", changer_theme);


var nom = document.getElementById("nom");
var prenom = document.getElementById("prenom");
var mail = document.getElementById("mail");
var num = document.getElementById("tel");
var message = document.getElementById("message");
var form = document.getElementById("contactForm");

let contact = function (event) {

    if (!mail.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        event.preventDefault();
        alert("Ton adresse mail n'est pas valide !");
        return;
    }

    if (num.value !== "" && !num.value.match(/^(06|07)[0-9]{8}$/)) {
        event.preventDefault();
        alert("Soit votre numéro ne commence pas par 06 ou 07, soit il n'a pas 10 chiffres");
        return;
    }

    var civiliteCochee = document.querySelector('input[name="civilite"]:checked');

    let civilite = "Non précisée";
    if (civiliteCochee) {
        civilite = civiliteCochee.value;
    }

    let contact = {
        civilite: civiliteCochee ? civiliteCochee.value : "Non précisée",
        nom: nom.value,
        prenom: prenom.value,
        mail: mail.value,
        telephone: num.value,
        message: message.value
    };

    console.log(contact); 
    alert("Merci !");
};

form.addEventListener("submit", contact);