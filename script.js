// test
function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}

function applique(f, tab) {
  var resultat = [];
  for (var i = 0; i < tab.length; i++) {
    resultat.push(f(tab[i]));
  }
  return resultat;
}

console.log("Factorielle de 6 :", fact(6));
console.log(
  "Factorielle de [1,2,3,4,5,6] :",
  applique(fact, [1, 2, 3, 4, 5, 6]),
);
console.log(
  "Fonction anonyme +1 sur [1,2,3,4,5,6] :",
  applique(
    function (n) {
      return n + 1;
    },
    [1, 2, 3, 4, 5, 6],
  ),
);

var SERVER_URL =
  "https://81daf9a0-6366-46a4-9e6c-732b568b8c37-00-21ap6fly73uh6.worf.replit.dev:8080";

function update(tableau) {
  var liste = document.getElementById("liste-messages");
  liste.innerHTML = "";
  for (var i = 0; i < tableau.length; i++) {
    var li = document.createElement("li");
    li.textContent =
      tableau[i].pseudo + " (" + tableau[i].date + ") : " + tableau[i].msg;
    liste.appendChild(li);
  }
}

// charger message depuis serveur
function chargerMessages() {
  fetch(SERVER_URL + "/msg/getAll")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      update(data);
    });
}

chargerMessages();

// poster message
document
  .getElementById("bouton-envoyer")
  .addEventListener("click", function () {
    var texte = document.getElementById("message").value;
    var pseudo = document.getElementById("pseudo").value;

    if (texte.trim() === "" || pseudo.trim() === "") {
      alert("Merci de remplir votre pseudo et votre message !");
      return;
    }

    // On encode le message et le pseudo pour l'URL
    var contenu = encodeURIComponent(pseudo + " : " + texte);

    fetch(SERVER_URL + "/msg/post/" + contenu)
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        if (data.code === 0) {
          document.getElementById("message").value = "";
          chargerMessages(); // on recharge la liste
        }
      });
  });

// mode sombre ou clair
var modeSombre = false;

document.getElementById("bouton-theme").addEventListener("click", function () {
  modeSombre = !modeSombre;
  if (modeSombre) {
    document.body.classList.add("sombre");
    document.getElementById("bouton-theme").textContent = "Mode clair";
  } else {
    document.body.classList.remove("sombre");
    document.getElementById("bouton-theme").textContent = "Mode sombre";
  }
});
