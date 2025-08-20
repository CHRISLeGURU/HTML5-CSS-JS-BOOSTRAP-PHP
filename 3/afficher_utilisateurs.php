<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Affichage des utilisateurs</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <div class="container">
        <div class="header">
            <h2>Récupération des données</h2>
            <h3>Récupérer et afficher tous les enregistrements de la table users</h3>
        </div>
        <div class="content"></div>

        <?php


        // creation des constantes contenant les valeurs de connexions
        define('BD_SERVER', 'localhost');
        define('BD_USERNAME', 'root');
        define('BD_PASSWORD', '');
        define('BD_NAME', 'mydatabasetest');

        $conn = mysqli_connect(BD_SERVER, BD_USERNAME, BD_PASSWORD, BD_NAME);

        if ($conn->connect_error) {
            echo '<div class="message error">Erreur lors de la connexion : ' . $conn->connect_error . '</div>';
            echo '</div></div></body></html>';
            exit();
        }

        // preparation de la commande sql d'insertion
        $sql = 'SELECT id_user, nom, email FROM users';

        // creation d'une variable result qui va contenir le resultat du l'execution de la requte sql
        $result = $conn->query($sql);

        // si la variable result contient des éléments, les afficher
        if ($result->num_rows > 0) {
            // Afficher les statistiques
            echo '<div class="stats">';
            echo '<div class="stats-number">' . $result->num_rows . '</div>';
            echo '<div class="stats-label">Utilisateur(s) trouvé(s)</div>';
            echo '</div>';

            echo '<h1 class="users-title">Liste des utilisateurs</h1>';
            echo '<div class="users-grid">';

            // parcourir et afficher le résultat grâce à une boucle
            while ($row = $result->fetch_assoc()) {
                echo '<div class="user-card">';
                echo '<div class="user-id">ID #' . htmlspecialchars($row["id_user"]) . '</div>';
                echo '<div class="user-name">' . htmlspecialchars($row["nom"]) . '</div>';
                echo '<div class="user-email">' . htmlspecialchars($row["email"]) . '</div>';
                echo '</div>';
            }
            echo '</div>';
        } else {
            // sinon on affiche un message qui indique qu'aucun utilisateur n'a été trouvé
            echo '<div class="no-users">';
            echo '<div class="no-users-icon">👤</div>';
            echo '<div class="no-users-message">Aucun utilisateur n\'a été trouvé dans la base de données</div>';
            echo '</div>';
        }

        // fermeture de la connexion
        $conn->close();

        // Informations sur la base de données
        echo '<div class="database-info">';
        echo '<h4>Informations de la base de données</h4>';
        echo '<p>Serveur : ' . BD_SERVER . ' | Base de données : ' . BD_NAME . '</p>';
        echo '<p>Table consultée : users (colonnes: id_user, nom, email)</p>';
        echo '<p>Requête SQL : SELECT id_user, nom, email FROM users</p>';
        echo '</div>';

        echo '</div></div>';
        ?>

</body>

</html>