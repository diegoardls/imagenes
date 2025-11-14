<?php
require "db.php";

$chat_id = $_POST["chat_id"];
$nombre = $_POST["nombre"];

$sql = "UPDATE chats SET nombre = ? WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("si", $nombre, $chat_id);
$stmt->execute();

echo "ok";

$stmt->close();
$conn->close();
?>
