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

$uploadsDir = '../9/uploads/';
// lister toutes les images du dossier uploads
$images = glob($uploadsDir . '*.{jpg,jpeg,png,gif}' , GLOB_BRACE);


?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UPLOADED PICTURES</title>
    <style>
        body {
            background: #f7f9fc;
            font-family: 'Segoe UI', Arial, sans-serif;
            margin: 0;
            padding: 0;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        h2 {
            color: #2d3e50;
            margin-top: 40px;
            font-size: 2rem;
            letter-spacing: 1px;
        }
        .dashboard-link {
            display: inline-block;
            margin: 20px 0 40px 0;
            padding: 10px 24px;
            background: #4e73df;
            color: #fff;
            border-radius: 6px;
            text-decoration: none;
            font-weight: 500;
            transition: background 0.2s;
        }
        .dashboard-link:hover {
            background: #2e59d9;
        }
        .images-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 24px;
            width: 90vw;
            max-width: 900px;
            margin-bottom: 40px;
        }
        .images-grid img {
            width: 100%;
            max-width: 220px;
            height: 180px;
            object-fit: cover;
            border-radius: 10px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.08);
            background: #fff;
            border: 1px solid #e3e6f0;
        }
        .no-image {
            color: #888;
            font-size: 1.1rem;
            margin-top: 40px;
        }
    </style>
</head>
<body>
    <h2>Les images uploadés</h2>
    <a class="dashboard-link" href="../6/dashboard.php">Retour au dashboard</a>

    <?php if (!empty($images)) :?>
        <div class="images-grid">
            <?php foreach ($images as $imagePath) :  ?>
                <img src="<?php echo htmlspecialchars($imagePath);  ?>" alt="image du site ">
            <?php endforeach; ?>
        </div>
    <?php else :  ?>
        <p class="no-image">Aucune image n'a été uploadé</p>
    <?php  endif; ?>
</body>
</html>