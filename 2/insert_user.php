<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Insertion des données</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <div class="container">
        <div class="header">
            <h2>Insertion de données - PHP & MySQL - Requête préparée</h2>
        </div>
        <div class="content">

            <?php

            // creation des constantes contenant les valeurs de connexions
            
            define('BD_SERVER', 'localhost');
            define('BD_USERNAME', 'root');
            define('BD_PASSWORD', '');
            define('BD_NAME', 'mydatabasetest');

            // creation de la conexion
            $conn = mysqli_connect(BD_SERVER, BD_USERNAME, BD_PASSWORD, BD_NAME);

            // tester si la connexion a échoué
            if ($conn->connect_error) {
                echo '<div class="message error">Erreur de connexion : ' . $conn->connect_error . '</div>';
                echo '</div></div></body></html>';
                exit();
            }

            // les données à insérer sont codées manuellement
            $nom = "kylian mbappé";
            $email = "km10@gmail.com";

            // Affichage des informations utilisateur
            echo '<div class="user-info">';
            echo '<h3>Informations de l\'utilisateur à insérer :</h3>';
            echo '<div class="user-detail"><strong>Nom :</strong> <span>' . htmlspecialchars($nom) . '</span></div>';
            echo '<div class="user-detail"><strong>Email :</strong> <span>' . htmlspecialchars($email) . '</span></div>';
            echo '</div>';

            // preparation des requetes à inserer dans la DB
            // creation d'une variable sql contenant la requete
            $sql = "INSERT INTO users (nom, email) VALUES (?,?)";

            if ($stmt = $conn->prepare($sql)) {
                $stmt->bind_param("ss", $nom, $email);

                // exécuter la déclaration préparée
                if ($stmt->execute()) {
                    echo '<div class="message success">L\'utilisateur a été ajouté avec succès !</div>';
                } else {
                    echo '<div class="message error">Erreur lors de l\'insertion de l\'utilisateur : ' . $stmt->error . '</div>';
                }

                // fermer la déclaration
                $stmt->close();
            } else {
                echo '<div class="message error">Erreur lors de la préparation de la requête : ' . $conn->error . '</div>';
            }

            // fermer la connexion
            $conn->close();

            echo '<div class="database-info">';
            echo '<h4>Informations de la base de données</h4>';
            echo '<p>Serveur : ' . BD_SERVER . ' | Base de données : ' . BD_NAME . '</p>';
            echo '<p>Table utilisée : users (colonnes: nom, email)</p>';
            echo '</div>';

            echo '</div></div>';

            ?>
</body>

</html>