<?php

session_start();

if (!isset($_SESSION['loggedin'])|| $_SESSION['loggedin']!== true){
    die (" vous devez etre connecte pour telecharger des images");
}
// fichier de traititement de l'inscription du user
define('DB_SERVER', 'localhost');
define ('DB_USERNAME','root');
define ('DB_PASSWORD','');
define ('DB_NAME','mydatabasetest');

// connexion a la base de donnee
$conn = new mysqli( DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_NAME);

if ($conn->connect_error){
    die ("Connection failed: " . $conn->connect_error);
}

// creer automatiquement le dossier uploads s'il n'existe pas
$uploadsDir = 'uploads/';

if (!is_dir($uploadsDir)){
    mkdir ($uploadsDir, 0777, true);
}

if ($_SERVER['REQUEST_METHOD']== "POST" && isset($_FILES["image_upload"])){
    $file = $_FILES["image_upload"];
    $userId = $_SESSION['id']; // recuperer l'id de l'utilisateur

    // verification des erreurs d'upload
    if ($file["error"] !== UPLOAD_ERR_OK){
        die (" erreur lors du telechargement du fichier :" . $file["error"]);
    }

    // verifier le type MME du fichier via une validation simple
    // creation d'une variable contenant un tableau de extensions valide
    $allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];

    // on verifie si le type de l'image uploadé fait partie de notre tableau de type
    if (!in_array($file["type"], $allowedTypes)){
        die ( " sueles les images PNG, JPEG, et GIF sont autorisées");

    }

    // génerer un nom de fichier unique pour eviter les collisions et les problemes
    $extension = pathinfo($file["name"], PATHINFO_EXTENSION);
    // chaque image aura comme nom upload_ + plus un uid unique autogéneré
    $newFileName = uniqid('upload_', true) . '.'. $extension;   
    // le chemin de destination sera notre dosser Uploads dans lequel toutes les images seront stockés
    $destinationPath = $uploadsDir . $newFileName;

    // deplaceer le fichier temporaire vers la destination finale
    if (move_uploaded_file($file["tmp_name"], $destinationPath)){


        // enregistrer le chemin de l'image dans la DB
        $sql = "INSERT INTO images (chemin_image, user_id) VALUES (?, ?)";
        if ($stmt = $conn->prepare($sql)){
            $stmt->bind_param("si",$destinationPath,$userId);
            if ($stmt->execute()){
                echo "l'image a été telechargé et enregistré dans la DATABASE ";
            }else {
                echo " l'image a été telechargé mais une erreur est survenu";
            }
            $stmt->close();
        
        } else {
        echo " Erreur de preparation de la requete d'enregistrement ";
    }


}else {
    echo " Erreur de deplacement de fichier  ";
}
}else {
    echo " Aucun fichier n'a été soumis";
}



?>