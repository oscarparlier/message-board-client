<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Message Board</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <header>
      <h1>Message Board</h1>
      <p>Bienvenue sur le tableau de messages de CentraleSupélec</p>
      <button id="bouton-theme">Mode sombre</button>
    </header>

    <main>
      <section id="config">
        <h2>Serveur</h2>
        <label for="server-url">Adresse du micro-service :</label>
        <input type="text" id="server-url" value="https://81daf9a0-6366-46a4-9e6c-732b568b8c37-00-21ap6fly73uh6.worf.replit.dev:8080" />
        <button id="bouton-connect">Connecter</button>
      </section>

      <section id="messages">
        <h2>Messages</h2>
        <ul id="liste-messages">
          <li>Bonjour tout le monde !</li>
          <li>Bienvenue sur ce message board.</li>
          <li>N'hésitez pas à poster un message.</li>
          <li>Les chats sont formidables.</li>
          <li>Hello World !</li>
        </ul>
      </section>

      <section id="poster">
        <h2>Poster un message</h2>
        <label for="pseudo">Votre pseudo :</label>
        <input type="text" id="pseudo" placeholder="Entre ton pseudo..." />
        <label for="message">Votre message :</label>
        <textarea id="message" placeholder="Écrit ton message ici..."></textarea>
        <button id="bouton-envoyer">Envoyer</button>
      </section>
    </main>
  </body>
  <script src="script.js"></script>
</html>