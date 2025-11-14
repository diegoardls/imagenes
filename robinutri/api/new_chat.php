<?php
require "db.php";

$nombre = isset($_POST["nombre"]) ? $_POST["nombre"] : "Chat sin nombre";

$sql = "INSERT INTO chats (nombre) VALUES (?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $nombre);
$stmt->execute();

echo $stmt->insert_id; // ← ESTE ID se envía al JS

$stmt->close();
$conn->close();
?>
