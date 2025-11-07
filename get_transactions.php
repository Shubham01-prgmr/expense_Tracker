<?php
include 'db.php';

$sql = "SELECT * FROM transactions ORDER BY id DESC";
$result = $conn->query($sql);

$transactions = [];

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $transactions[] = $row;
    }
}

echo json_encode($transactions);

$conn->close();
?>
