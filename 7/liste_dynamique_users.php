<?php
define('BD_SERVER', 'localhost');
define('BD_USERNAME', 'root');
define('BD_PASSWORD', '');
define('BD_NAME', 'mydatabasetest');

// utilisation de mySqli pour la connexion
$conn = new mysqli(BD_SERVER, BD_USERNAME, BD_PASSWORD, BD_NAME);

// verifier si la connexion a reussi
if ($conn->connect_error) {
    die("Une erreur est survenue  :" . $conn->connect_error);
}

//requete SQL de selection et de changement de l'ordre
$sql = "SELECT id_user, nom, email FROM users ORDER BY id_user DESC";
$result = $conn->query($sql);

?>
<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Liste dynamique des utilisateurs</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <div class="container">
        <div class="header">
            <h2>Affichage dynamique avec PHP</h2>
            <h3>Affichage d'une page HTML dynamique à partir des données de la BD</h3>
            <h4>Liste des utilisateurs dynamique par ordre décroissant</h4>
        </div>
        <div class="content"></div>

        <?php
        // verifier si la variable result contient des elements et execute le code suivant
        if ($result->num_rows > 0):
            ?>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Email</th>
                    </tr>
                </thead>

                <tbody>
                    <?php
                    while ($row = $result->fetch_assoc()): ?>

                        <tr>
                            <td> <?php echo htmlspecialchars($row["id_user"]); ?></td>
                            <td> <?php echo htmlspecialchars($row["nom"]); ?></td>
                            <td> <?php echo htmlspecialchars($row["email"]); ?></td>
                        </tr>

                    <?php endwhile; ?>
                </tbody>
            </table>

        <?php else: ?>
            <div class="no-data">
                Aucun utilisateur trouvé dans la base de données.
            </div>
        <?php endif; ?>

        <?php $conn->close(); ?>
    </div>
    </div>
</body>

</html>