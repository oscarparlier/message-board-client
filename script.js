var SERVER_URL = "https://message-board-server-2i1q.onrender.com";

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

console.log("fact(6) =", fact(6));
console.log("applique(fact, [1..6]) =", applique(fact, [1,2,3,4,5,6]));
console.log("applique(n+1, [1..6]) =", applique(function(n) { return n + 1; }, [1,2,3,4,5,6]));

function update(tableau) {
  var liste = document.getElementById("liste-messages");
  liste.innerHTML = "";
  for (var i = 0; i < tableau.length; i++) {
    var li = document.createElement("li");
    li.textContent = tableau[i].pseudo + " (" + tableau[i].date + ") : " + tableau[i].msg;
    liste.appendChild(li);
  }
}

function chargerMessages() {
  fetch(SERVER_URL + "/msg/getAll")
    .then(function(response) { return response.json(); })
    .then(function(data) { update(data); });
}

chargerMessages();

document.getElementById("bouton-envoyer").addEventListener("click", function() {
  var texte  = document.getElementById("message").value;
  var pseudo = document.getElementById("pseudo").value;

  if (texte.trim() === "" || pseudo.trim() === "") {
    alert("Merci de remplir votre pseudo et votre message !");
    return;
  }

  var contenu = encodeURIComponent(pseudo + " : " + texte);
  fetch(SERVER_URL + "/msg/post/" + contenu)
    .then(function(response) { return response.json(); })
    .then(function(data) {
      if (data.code === 0) {
        document.getElementById("message").value = "";
        chargerMessages();
      }
    });
});

var modeSombre = false;
document.getElementById("bouton-theme").addEventListener("click", function() {
  modeSombre = !modeSombre;
  document.body.classList.toggle("sombre", modeSombre);
  document.getElementById("bouton-theme").textContent = modeSombre ? "Mode clair" : "Mode sombre";
});.getElementById("server-url").value.trim();
    chargerMessages();
  });
}

// Envoi d'un message
var boutonEnvoyer = document.getElementById("bouton-envoyer");
if (boutonEnvoyer) {
  boutonEnvoyer.addEventListener("click", function() {
    var pseudo = document.getElementById("pseudo").value.trim();
    var contenu = document.getElementById("message").value.trim();
    if (!contenu) return;

    if (serverUrl) {
      fetch(serverUrl + "/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pseudo: pseudo, contenu: contenu })
      })
        .then(function(response) {
          if (!response.ok) throw new Error("Erreur réseau : " + response.status);
          document.getElementById("message").value = "";
          chargerMessages();
        })
        .catch(function(err) {
          console.warn("Impossible d'envoyer le message :", err.message);
        });
    } else {
      var liste = document.getElementById("liste-messages");
      var li = document.createElement("li");
      li.textContent = (pseudo ? pseudo + " : " : "") + contenu;
      liste.appendChild(li);
      document.getElementById("message").value = "";
    }
  });
}

// Basculer le mode sombre
var boutonTheme = document.getElementById("bouton-theme");
if (boutonTheme) {
  boutonTheme.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    boutonTheme.textContent = document.body.classList.contains("dark")
      ? "Mode clair"
      : "Mode sombre";
  });
}
