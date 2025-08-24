<?php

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

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // recuperation des donnees du formulaire
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $confirm_password = $_POST['confirm_password'];

    // 1 validation des donnees (exemple simple)
    if (empty($username) || empty($email) || empty($password) || empty($confirm_password)) {
        die("Veuillez remplir tous les champs");
    }

    // 2.validation de l'email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)){
        die("format d'email invalide");
    }

    // 3. verifier la correspondance des mots de passe
    if ($password !== $confirm_password){
        die("les mots de passe ne correspondent pas");
    }

    // 4. verifier si l'email et le username exostent deja dans la database
    //requete sql SELECT 
    $sql_check = " SELECT id_user FROM users WHERE email = ? OR nom = ?";
    if ($stmt_check = $conn->prepare($sql_check)){
        $stmt_check->bind_param("ss",$email, $nom);
        $stmt_check->execute();
        // apres execution de la commande sql on stocker le resultat dans la variable stmt_checkk
        $stmt_check->store_result();
        
        // si on a 1 ou plus de 1 cela veut dire qu'un utilisateur avec ce username ou email  existe deja
        if ($stmt_check->num_rows > 0){
            die ("cet email ou ce username est deja enregistré dans le database");
        }
        $stmt_check->close();

    }else {
            die("erreur lors de la preparation de la verifation :" . $conn->error);
        }



    // 5.hachage du mot de passe
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    // 6 insertion dans la base de donnee
    $sql_insert = "INSERT INTO users (nom, email, mot_de_passe) VALUES (?, ?, ?)";
    if ($stmt_insert = $conn->prepare($sql_insert)){
        $stmt_insert->bind_param("sss", $username, $email, $hashed_password);
        if ($stmt_insert->execute()) {
        echo "Signup successful!, vous pouvez vous connectez";

        // apres l'enreigistrement on peu rediriger l'utilisateur vers la page login.html
        header ("Location: ../4/login.html");
        exit();
        }else {
            echo " Erreur lors de l'inscription :" . $stmt_insert->error;
        }
        $stmt_insert->close();
    }
}else{
        echo " Accées  Invalide";
    }  
    $conn->close();
?>