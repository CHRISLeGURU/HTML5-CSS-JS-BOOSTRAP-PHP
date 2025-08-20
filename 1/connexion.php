<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CONNEXION A LA BD</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background-color: #f5f5f5;
        }

        h1 {
            color: #333;
            text-align: center;
            margin-bottom: 30px;
        }

        .message {
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
            font-weight: bold;
            text-align: center;
        }

        .success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }

        .error {
            background-color: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
    </style>
</head>

<body>
    <h1>Connexion à une base de données - PHP & MySQL</h1>

    <?php
    // creation des constantes contenant les valeurs de connexions
    
    define('BD_SERVER', 'localhost');
    define('BD_USERNAME', 'root');
    define('BD_PASSWORD', '');
    define('BD_NAME', 'myDataBaseTest');

    // utilisation de mySqli pour la connexion
    $conn = new mysqli(BD_SERVER, BD_USERNAME, BD_PASSWORD, BD_NAME);

    // verifier si la connexion a reussi
    if ($conn->connect_error) {
        echo '<div class="message error">Une erreur est survenue lors de la connexion à la base de données : ' . $conn->connect_error . '</div>';
    } else {
        echo '<div class="message success">La connexion à la base de données a parfaitement fonctionné !</div>';
    }

    // fermeture de la connexion en appelant la fonction close sur la varianle conexion
    $conn->close();



    ?>



</body>

</html>