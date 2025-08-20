<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PDO Select - Liste des utilisateurs</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>Utilisation de PDO pour la récupération des données</h1>
            <p>Connexion et sélection avec PDO (PHP Data Objects)</p>
        </div>
        <div class="content">

            <?php
            // UTILISATION DE PDO POUR LA CONNEXION ET LA RECUPERATION DES DONNES (SELECT)
            
            $dsn = 'mysql:host=localhost;dbname=mydatabasetest;charset=utf8';
            $username = "root";
            $password = "";

            // UTILISATION DU BLOC TRY AND CATCH
            try {
                $pdo = new PDO($dsn, $username, $password);

                // définir le mode d'erreur 
                $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

                echo '<div class="connection-status">Connexion PDO réussie !</div>';

                $stmt = $pdo->query("SELECT id_user, nom, email FROM users");
                $users = $stmt->fetchAll(PDO::FETCH_ASSOC);

                if ($users) {
                    echo '<h1 class="users-title">Liste de tous les utilisateurs via PDO</h1>';
                    echo '<ul class="users-list">';

                    foreach ($users as $user) {
                        echo '<li class="user-item">';
                        echo '<span class="user-id">ID ' . htmlspecialchars($user["id_user"]) . '</span>';
                        echo '<span class="user-name">' . htmlspecialchars($user["nom"]) . '</span>';
                        echo '<span class="user-email">' . htmlspecialchars($user["email"]) . '</span>';
                        echo '</li>';
                    }
                    echo '</ul>';
                } else {
                    echo '<div class="no-users">Aucun utilisateur trouvé via PDO</div>';
                }

            } catch (PDOException $e) {
                echo '<div class="error-message">Erreur de connexion via PDO : ' . $e->getMessage() . '</div>';
            }

            // La connexion avec PDO est un peu différente que celle avec mysqli
// Ici on n'a pas besoin de fermer la connexion, elle se ferme automatiquement après la fin du script
            ?>

            
        </div>
    </div>
</body>

</html>