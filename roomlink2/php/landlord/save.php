<?php
$conn = new PDO("mysql:host=localhost;dbname=boarding_house", "root", "");
$fullname = $_POST['fullname'];
$password = $_POST['password'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$address = $_POST['address'];
$valid_id = $_FILES['valid_id']['name'];
$permit = $_FILES['permit']['name'];
$stmt = $conn->prepare("UPDATE landlords SET fullname = :fullname, password = :password, email = :email, phone = :phone, address = :address, valid_id = :valid_id, permit = :permit WHERE landlord_id = :id");
$stmt->bindParam(':fullname', $fullname);
$stmt->bindParam(':password', $password);
$stmt->bindParam(':email', $email);
$stmt->bindParam(':phone', $phone);
$stmt->bindParam(':address', $address);
$stmt->bindParam(':valid_id', $valid_id);
$stmt->bindParam(':permit', $permit);
$stmt->execute();
if(stmt){
    echo json_encode(["msg"=>"data saved"]);

}else{echo json_encode(["msg"=>"error"]);
}
?>