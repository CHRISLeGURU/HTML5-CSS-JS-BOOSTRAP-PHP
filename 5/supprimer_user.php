<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Suppression d'utilisateur</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <div class="container">
        <div class="header">
            <h2>Suppression de données - PHP & MySQL - Requête préparée</h2>
        </div>
        <div class="content"></div>

        <?php

        define('BD_SERVER', 'localhost');
        define('BD_USERNAME', 'root');
        define('BD_PASSWORD', '');
        define('BD_NAME', 'mydatabasetest');

        // utilisation de mySqli pour la connexion
        $conn = new mysqli(BD_SERVER, BD_USERNAME, BD_PASSWORD, BD_NAME);

        if ($conn->connect_error) {
            echo '<div class="message error">Erreur lors de la connexion : ' . $conn->connect_error . '</div>';
            echo '</div></div></body></html>';
            exit();
        }

        // id de l'utilisateur à supprimer
        $idUserDel = 3;

        // Affichage des informations de suppression
        echo '<div class="delete-info">';
        echo '<h3>Opération de suppression</h3>';
        echo '<div class="delete-detail"><strong>ID Utilisateur à supprimer :</strong> <span>#' . htmlspecialchars($idUserDel) . '</span></div>';
        echo '</div>';

        // requête sql de suppression
        $sql = "DELETE FROM users WHERE id_user = ?";

        if ($stmt = $conn->prepare($sql)) {
            $stmt->bind_param("i", $idUserDel);

            if ($stmt->execute()) {
                if ($stmt->affected_rows > 0) {
                    echo '<div class="message success">Utilisateur ID #' . $idUserDel . ' supprimé avec succès !</div>';

                    // Statistiques de l'opération
                    echo '<div class="stats-grid">';
                    echo '<div class="stat-card">';
                    echo '<div class="stat-number">1</div>';
                    echo '<div class="stat-label">Ligne supprimée</div>';
                    echo '</div>';
                    echo '<div class="stat-card">';
                    echo '<div class="stat-number">' . $idUserDel . '</div>';
                    echo '<div class="stat-label">ID utilisateur</div>';
                    echo '</div>';
                    echo '</div>';
                } else {
                    echo '<div class="message warning">Aucun utilisateur supprimé (ID #' . $idUserDel . ' non trouvé)</div>';
                }
            } else {
                echo '<div class="message error">Erreur lors de la suppression : ' . $stmt->error . '</div>';
            }
            $stmt->close();
        } else {
            echo '<div class="message error">Erreur de préparation de la requête : ' . $conn->error . '</div>';
        }

        $conn->close();

        

        // Informations sur la base de données
        echo '<div class="database-info">';
        echo '<h4>Informations de la base de données</h4>';
        echo '<p>Serveur : ' . BD_SERVER . ' | Base de données : ' . BD_NAME . '</p>';
        echo '<p>Table modifiée : users</p>';
        echo '<p>Type d\'opération : DELETE avec requête préparée</p>';
        echo '</div>';

        echo '</div></div>';

        ?>

</body>

</html>