 <?php
            // création des constantes contenant les valeurs de connexions
            define('BD_SERVER', 'localhost');
            define('BD_USERNAME', 'root');
            define('BD_PASSWORD', '');
            define('BD_NAME', 'mydatabasetest');

            // utilisation de mySqli pour la connexion
            $conn = new mysqli(BD_SERVER, BD_USERNAME, BD_PASSWORD, BD_NAME);
            
            if ($conn->connect_error) {
               die ( "Erreur de connexion :" . $conn->connect_error );
                
            }

            if ($_SERVER['REQUEST_METHOD'] == 'POST') {
                // vérifier si les champs sont définis et pas vides
                if (isset($_POST['nom']) && isset($_POST['email']) && !empty($_POST['nom']) && !empty($_POST['email'])) {
                    
                    // stocker les valeurs dans les variables email et nom
                    $nom = $_POST['nom'];
                    $email = $_POST['email'];

                    // préparation de la requête
                    $sql = "INSERT INTO users (nom, email) VALUES (?, ?)";
                    if ($stmt = $conn->prepare($sql)) {
                        $stmt->bind_param("ss", $nom, $email);
                        if ($stmt->execute()) {
                            // rediriger vers le fichier liste_dynamique en cas de succès
                            header("Location: ../7/liste_dynamique_users.php");
                            exit(); // tjrs l'utiliser apres le code de redirection
                        } else {
                            // gestion de l'erreur 1062 qui intervient si l'email a deja été utilisé
                            if ($conn->errno == 1062) {
                                echo "Erreur : L\'email " . htmlspecialchars($email) . ' est déjà utilisé.';
                            } else {
                                echo 'Erreur lors de l\'insertion : ' . $stmt->error ;
                            }
                        }
                        $stmt->close();
                    } else {
                        echo 'Erreur de préparation de la requête  ' . $conn->error ;
                    }
                } else {
                    echo 'Veuillez remplir tous les champs requis';
                }
            } else {
                echo " acces invalide au script de traitement";
            }

            $conn->close();

        ?>
