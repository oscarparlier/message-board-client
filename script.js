// on calcule la fact de n
function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}

// on applique fact à chaque élément du tableau
function applique(f, tab) {
  var resultat = [];
  for (var i = 0; i < tab.length; i++) {
    resultat.push(f(tab[i]));
  }
  return resultat;
}

console.log("fact(6) =", fact(6));
console.log("applique(fact, [1..6]) =", applique(fact, [1, 2, 3, 4, 5, 6]));
console.log("applique(n+1, [1..6]) =", applique(function(n) { return n + 1; }, [1, 2, 3, 4, 5, 6]));

// URL du serveur (modifiable via l'interface)
var serverUrl = document.getElementById("server-url")
  ? document.getElementById("server-url").value
  : "";

// Charger les messages depuis le serveur
function chargerMessages() {
  if (!serverUrl) return;
  fetch(serverUrl + "/messages")
    .then(function(response) {
      if (!response.ok) throw new Error("Erreur réseau : " + response.status);
      return response.json();
    })
    .then(function(messages) {
      var liste = document.getElementById("liste-messages");
      liste.innerHTML = "";
      messages.forEach(function(msg) {
        var li = document.createElement("li");
        li.textContent = (msg.pseudo ? msg.pseudo + " : " : "") + msg.contenu;
        liste.appendChild(li);
      });
    })
    .catch(function(err) {
      console.warn("Impossible de charger les messages :", err.message);
    });
}

// Connexion au serveur
var boutonConnect = document.getElementById("bouton-connect");
if (boutonConnect) {
  boutonConnect.addEventListener("click", function() {
    serverUrl = document.getElementById("server-url").value.trim();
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
