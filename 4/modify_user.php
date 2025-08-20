<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modification d'utilisateur</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <div class="container">
        <div class="header">
            <h2>Mise à jour de données - PHP & MySQL - Requête préparée</h2>
            <h3>Modification d'un enregistrement existant dans la table users</h3>
        </div>
        <div class="content"></div>

        <?php

        // creation des constantes contenant les valeurs de connexions
        
        define('BD_SERVER', 'localhost');
        define('BD_USERNAME', 'root');
        define('BD_PASSWORD', '');
        define('BD_NAME', 'mydatabasetest');

        // utilisation de mySqli pour la connexion
        $conn = new mysqli(BD_SERVER, BD_USERNAME, BD_PASSWORD, BD_NAME);

        if ($conn->connect_error) {
            echo '<div class="message error">Erreur de connexion : ' . $conn->connect_error . '</div>';
            echo '</div></div></body></html>';
            exit();
        }

        // Nouvelles données codées en dur 
        $nouvelleEmail = "chrisnew2@gmail.com";
        $idUser = 2;

        // Affichage des informations de mise à jour
        echo '<div class="update-info">';
        echo '<h3>Opération de mise à jour</h3>';
        echo '<div class="update-detail"><strong>ID Utilisateur :</strong> <span>#' . htmlspecialchars($idUser) . '</span></div>';
        echo '<div class="update-detail"><strong>Nouvel email :</strong> <span>' . htmlspecialchars($nouvelleEmail) . '</span></div>';
        echo '</div>';

        // commande SQL
        $sql = "UPDATE users SET email = ? WHERE id_user = ?";

        if ($stmt = $conn->prepare($sql)) {
            $stmt->bind_param("si", $nouvelleEmail, $idUser);

            if ($stmt->execute()) {
                if ($stmt->affected_rows > 0) {
                    echo '<div class="message success">Utilisateur ID #' . $idUser . ' mis à jour avec succès !</div>';

                    // Statistiques de l'opération
                    echo '<div class="stats-grid">';
                    echo '<div class="stat-card">';
                    echo '<div class="stat-number">1</div>';
                    echo '<div class="stat-label">Ligne modifiée</div>';
                    echo '</div>';
                    echo '<div class="stat-card">';
                    echo '<div class="stat-number">' . $idUser . '</div>';
                    echo '<div class="stat-label">ID utilisateur</div>';
                    echo '</div>';
                    echo '</div>';
                } else {
                    echo '<div class="message warning">Aucun utilisateur mis à jour (ID #' . $idUser . ' non trouvé)</div>';
                }
            } else {
                echo '<div class="message error">Erreur lors de la mise à jour : ' . $stmt->error . '</div>';
            }

            $stmt->close();
        } else {
            echo '<div class="message error">Erreur lors de la préparation de la requête : ' . $conn->error . '</div>';
        }

        $conn->close();

       

        // Informations sur la base de données
        echo '<div class="database-info">';
        echo '<h4>Informations de la base de données</h4>';
        echo '<p>Serveur : ' . BD_SERVER . ' | Base de données : ' . BD_NAME . '</p>';
        echo '<p>Table modifiée : users (colonne: email)</p>';
        echo '<p>Type d\'opération : UPDATE avec requête préparée</p>';
        echo '</div>';

        echo '</div></div>';
        ?>

</body>

</html>