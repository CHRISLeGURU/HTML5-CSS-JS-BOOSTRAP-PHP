
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Traitement ajout utilisateur</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Traitement de l'ajout d'utilisateur</h2>
        </div>
        <div class="content">

<?php
    // création des constantes contenant les valeurs de connexions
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

    if ($_SERVER['REQUEST_METHOD'] == 'POST') {
        // vérifier si les champs sont définis et pas vides
        if (isset($_POST['nom']) && isset($_POST['email']) && !empty($_POST['nom']) && !empty($_POST['email'])) {
            
            // stocker les valeurs dans les variables email et nom
            $nom = $_POST['nom'];
            $email = $_POST['email'];

            // affichage des informations reçues
            echo '<div class="form-info">';
            echo '<p><strong>Données reçues :</strong> Nom = "' . htmlspecialchars($nom) . '", Email = "' . htmlspecialchars($email) . '"</p>';
            echo '</div>';

            // préparation de la requête
            $sql = "INSERT INTO users (nom, email) VALUES (?, ?)";
            if ($stmt = $conn->prepare($sql)) {
                $stmt->bind_param("ss", $nom, $email);
                if ($stmt->execute()) {
                    echo '<div class="message success">Nouvel utilisateur "' . htmlspecialchars($nom) . '" ajouté avec succès !</div>';
                    echo '<div class="form-info">';
                    echo '<p>ID généré : ' . $conn->insert_id . '</p>';
                    echo '</div>';
                } else {
                    echo '<div class="message error">Erreur lors de l\'insertion : ' . $stmt->error . '</div>';
                }
                $stmt->close();
            } else {
                echo '<div class="message error">Erreur de préparation de la requête : ' . $conn->error . '</div>';
            }
        } else {
            echo '<div class="message error">Veuillez remplir tous les champs requis.</div>';
        }
    } else {
        echo '<div class="message error">Accès invalide au script de traitement. Utilisez le formulaire.</div>';
    }

    $conn->close();
?>

            <div class="form-info">
                <p><a href="ajout_user_form.html">← Retour au formulaire</a></p>
            </div>
        </div>
    </div>

<style>
.message {
    padding: 15px;
    border-radius: 5px;
    margin: 20px 0;
    text-align: center;
}

.success {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

a {
    color: #007bff;
    text-decoration: none;
}

a:hover {
    text-decoration: underline;
}
</style>

</body>
</html>