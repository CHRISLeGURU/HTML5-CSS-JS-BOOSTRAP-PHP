<?php
// srcipt php de trairement lors du login
// fihier de traitement de la connexion des users

// demarrer la session
session_start();

define('DB_SERVER', 'localhost');
define('DB_USERNAME', 'root');

define('DB_PASSWORD', '');
define ('DB_NAME', 'mydatabasetest');

$conn = new mysqli(DB_SERVER, DB_USERNAME, DB_PASSWORD,DB_NAME);

if($conn->connect_error){
    die("erreur de connexion à la database" . $conn->connect_error);


}

if ($_SERVER["REQUEST_METHOD"] == 'POST') {
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';

    if (empty($email)|| empty($password)){
        die(" veuillez inserer le mot de passe et le mail");
    }

    $sql = "SELECT id_user, nom, mot_de_passe FROM users WHERE email = ?";
    if ($stmt = $conn->prepare($sql)) {
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $stmt->store_result();

        if ($stmt->num_rows == 1){
            $stmt->bind_result($id, $username, $hashed_password);
            $stmt->fetch();

            if (password_verify($password, $hashed_password)){
                // si les mot de passe correspondent on demarre la session
                session_regenerate_id(true);  // génerer l'id de la session

                $_SESSION['loggedin'] = true;
                $_SESSION['id'] = $id;
                $_SESSION['username'] = $username;

                echo "conexion reussi! Ravi de vous revoir " . htmlspecialchars($username);

                // rediriger l'utilisateur vers son dashboard, qui est une page sécurisé et acccessible uniquement apres s'etre connecter
                header("Location: ../6/dashboard.php");
                exit();

            
            }else {
                echo "email ou mot de passe incoorect";
            }
        }else {
            echo "email ou mot de passe incorect";
        }

        $stmt->close();
    } else{
        echo "erreur lors de la preparartion de la requete : " . $conn->error;
    }
}else {
   echo " Acces invalide";
}

$conn->close();


?>