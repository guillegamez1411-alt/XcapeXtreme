function createGame() {
  // Genera un código aleatorio de 4 dígitos
  const code = Math.floor(1000 + Math.random() * 9000).toString();

  // Crea la partida en la base de datos
  db.ref("games/" + code).set({
    players: 0,
    state: "waiting",
    createdAt: Date.now()
  });

  // Redirige al host con el código como parámetro
  window.location.href = `host.html?code=${code}`;
}

function joinGame() {
  const code = prompt("Introduce el código de la partida:");
  if (!code) return;

  const gameRef = db.ref("games/" + code);

  gameRef.once("value", snapshot => {
    if (!snapshot.exists()) {
      alert("Partida no encontrada");
      return;
    }

    gameRef.child("players").transaction(p => (p || 0) + 1);
    alert("Te has unido a la partida " + code);
  });
}
