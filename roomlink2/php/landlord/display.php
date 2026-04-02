<?php
$conn = new PDO("mysql:host=localhost;dbname=boarding_house", "root", "");
$stmt = $conn->prepare("SELECT * FROM landlords");
$stmt->execute();
$landlords = $stmt->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($landlords);
?>