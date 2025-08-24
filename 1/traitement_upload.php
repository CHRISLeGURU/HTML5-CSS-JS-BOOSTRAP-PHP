<?php

// creer automatiquement le dossier uploads s'il n'existe pas
$uploadsDir = 'uploads/';

if (!is_dir($uploadsDir)){
    mkdir ($uploadsDir, 007, true);
}

if ($_SERVER['REQUEST_METHOD']== "POST" && isset($_FILES["image_upload"])){
    $file = $_FILES["image_upload"];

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
        echo " l'image a étét télechargé avec succées  . Le nouveau nom est :" . $newFileName;
    } else {
        echo " Erreur lors du deplacement du fichier ";
    }


}else {
    echo " Aucun fichier n'a été soumis ou la methode de requete est incorrecte ";
}



?>