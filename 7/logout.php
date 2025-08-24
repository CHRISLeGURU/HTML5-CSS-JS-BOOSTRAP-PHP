
<?php
// script de deconnexion - logout

// demarrer la session
session_start();

// vider toutes les variables de session
$_SESSION = array();

// detruire la session
session_destroy();

// rediriger vers la page de login
header("Location: ../4/login.html");

?>