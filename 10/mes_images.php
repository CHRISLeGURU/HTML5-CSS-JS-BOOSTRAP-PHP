<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

// demarrer la sessiom
session_start();

// verifier si l'utilisateur est connecté si il ne l'est pas on le renvoi à la page login
if (!isset($_SESSION['loggedin'])|| $_SESSION['loggedin']!== true) {
    header("Location: ../4/login.html");
    exit();
}

// se connecter à la DATABASE
define('DB_SERVER', 'localhost');
define ('DB_USERNAME','root');
define ('DB_PASSWORD','');
define ('DB_NAME','mydatabasetest');

// connexion a la base de donnee
$conn = new mysqli( DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_NAME);

if ($conn->connect_error){
    die ("Connection failed: " . $conn->connect_error);
}

$userId = $_SESSION['id'];
$images = [];

// afficher les images uploadé par l'utilisateur connecté 

// recuper les chemins des images pour l'utilisateur connécté
$sql = "SELECT chemin_image FROM images WHERE user_id = ?";
if ($stmt = $conn->prepare($sql)){
    $stmt->bind_param("i", $userId);
    $stmt->execute();
    $result = $stmt->get_result();
    while ($row = $result->fetch_assoc()) {
        $images[] = $row['chemin_image'];
    }
    $stmt->close();
}else {
    echo " erreur de preparation de la requete de récuperation d'images :" . $conn->error;
}

$conn->close();

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Les images uploadées par un user</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h2>Les images uploadés</h2>
        <a href="../6/dashboard.php">Retour au dashboard</a>
        <?php if (!empty($images)) :?>
            <div class="images-grid">
                <?php foreach ($images as $imagePath) :  ?>
                    <img src="<?php echo htmlspecialchars($imagePath);  ?>" alt="image du site ">
                <?php endforeach; ?>
            </div>
        <?php else :  ?>
            <p>Aucune image n'a été uploadé</p>
        <?php  endif; ?>
    </div>
</body>
</html>