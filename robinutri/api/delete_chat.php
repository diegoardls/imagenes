<?php
require "db.php";

$chat_id = $_POST["chat_id"];

// Borrar mensajes
$stmt = $conn->prepare("DELETE FROM mensajes WHERE chat_id = ?");
$stmt->bind_param("i", $chat_id);
$stmt->execute();

// Borrar chat
$stmt = $conn->prepare("DELETE FROM chats WHERE id = ?");
$stmt->bind_param("i", $chat_id);
$stmt->execute();

echo "ok";

$stmt->close();
$conn->close();
?>
