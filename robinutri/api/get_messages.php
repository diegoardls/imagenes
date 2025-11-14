<?php
require "db.php";

$chat_id = $_GET["chat_id"];

$sql = "SELECT mensaje FROM mensajes WHERE chat_id = ? ORDER BY id ASC";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $chat_id);
$stmt->execute();

$result = $stmt->get_result();

$mensajes = [];
while ($row = $result->fetch_assoc()) {
    $mensajes[] = $row["mensaje"];
}

echo json_encode($mensajes);

$stmt->close();
$conn->close();
?>
