<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Insertion PDO Préparée</title>
    <style>
        body {
            background: #f7f7f7;
            font-family: Arial, sans-serif;
            margin: 40px;
        }
        .container {
            max-width: 500px;
            margin: auto;
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.08);
            padding: 32px 24px;
        }
        h1 {
            color: #2c3e50;
            text-align: center;
            margin-bottom: 24px;
        }
        .success {
            color: #27ae60;
            font-weight: bold;
        }
        .error {
            color: #c0392b;
            font-weight: bold;
        }
        .info {
            color: #2980b9;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Insertion PDO Préparée</h1>
        <?php
        // PDO - Insertion avec REQUETE preparée et marqueurs nommées
        $dsn = 'mysql:host=localhost;dbname=mydatabasetest;charset=utf8';
        $username = "root";
        $password = "";

        try {
            $pdo = new PDO($dsn, $username, $password);
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            echo  '<div class="info">Connexion réussie !</div>';

            // données à insérer
            $nom = "Marcus Rashford";
            $email = "marcusrashford@gmail.com";

            // requête préparée avec des marqueurs nommés
            $sql = "INSERT INTO users (nom, email) VALUES (:nom, :email)";
            $stmt = $pdo->prepare($sql);

            // liaison des paramètres
            $stmt->bindParam(':nom', $nom);
            $stmt->bindParam(':email', $email);

            if ($stmt->execute()) {
                echo '<div class="success">Nouvel enregistrement ' . htmlspecialchars($nom) . ' créé avec succès !</div>';
            } else {
                echo '<div class="error">Erreur lors de l\'insertion de l\'enregistrement.</div>';
            }
        } 
        // gestion des exceptions avec catch 
        catch (PDOException $e) {
            echo '<div class="error">Erreur de connexion : ' . $e->getMessage() . '</div>';
        }
        ?>
    </div>
</body>
</html>

