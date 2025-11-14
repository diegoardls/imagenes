<?php
require "db.php";

$chat_id = $_POST["chat_id"];
$mensaje = $_POST["mensaje"];

$sql = "INSERT INTO mensajes (chat_id, mensaje) VALUES (?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("is", $chat_id, $mensaje);
$stmt->execute();

echo "ok";

$stmt->close();
$conn->close();
?>
