
javascript:(function(){
  const povodna = prompt("Zadaj pôvodnú cenu produktu (€):");
  if(povodna === null) return;

  const aktualna = prompt("Zadaj aktuálnu zľavnenú cenu (€):");
  if(aktualna === null) return;

  const deklarovana = prompt("Zadaj uvádzanú zľavu (%):");
  if(deklarovana === null) return;

  const p = Number(povodna.replace(",", "."));
  const a = Number(aktualna.replace(",", "."));
  const d = Number(deklarovana.replace(",", "."));

  if(!Number.isFinite(p) || !Number.isFinite(a) ||
     !Number.isFinite(d) || p <= 0 || a < 0 ||
     a > p || d < 0 || d > 100){
    alert("CHYBA: Zadané hodnoty nie sú platné.");
    return;
  }

  const skutocna = (p-a)/p*100;
  const rozdiel = Math.abs(skutocna-d);

  const vysledok = rozdiel <= 0.1
    ? "VÝSLEDOK: ZĽAVA JE SPRÁVNA."
    : "VÝSLEDOK: ZĽAVA NESÚHLASÍ!";

  alert(
    "TESTOVANIE ZĽAVY\n\n"+
    "Pôvodná cena: "+p.toFixed(2)+" €\n"+
    "Aktuálna cena: "+a.toFixed(2)+" €\n"+
    "Deklarovaná zľava: "+d+" %\n"+
    "Vypočítaná zľava: "+skutocna.toFixed(2)+" %\n\n"+
    vysledok
  );
})();
