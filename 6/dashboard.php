<?php
// demarrer la session
session_start();

// verifier si l'utilisateur est connecté si il ne l'est pas on le renvoi à la page login

if (!isset($_SESSION['loggedin'])|| $_SESSION['loggedin']!== true) {
    header("Location: ../4/login.html");
    exit();
}


?>


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DASHBOARD USER</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h2>BIENVENUE, <?php  echo htmlspecialchars($_SESSION['username']); ?> !</h2>

        <p>Ceci est votre tableau de bord. Seuls les utilisateurs connectés peuvent y accéder.</p>
        
        <div class="nav-links">
            <a href="../1/upload_form.html" class="action-link">Uploader une image</a>
            <a href="./USER/liste_dynamique_users.php" class="action-link">Voir la liste des utilisateurs</a>
            <a href="../7/logout.php" class="logout-link">Se déconnecter</a>
        </div>
    </div>
</body>
</html>