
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

// on teste
console.log("Factorielle de 6 :", fact(6));
console.log("Factorielle de [1,2,3,4,5,6] :", applique(fact, [1,2,3,4,5,6]));
console.log("Fonction anonyme +1 sur [1,2,3,4,5,6] :", applique(function(n) { return n + 1; }, [1,2,3,4,5,6]));