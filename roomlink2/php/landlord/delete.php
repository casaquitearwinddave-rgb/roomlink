<?php
    $conn = new PDO("mysql:host=localhost;dbname=boarding_house", "root", "");

    $id = $_post['landlord_id'];
    $stmt = $conn->prepare("DELETE FROM landlords WHERE landlord_id = :id");
    $stmt->bindParam(':id', $id);
$stmt->execute();
?>