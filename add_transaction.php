<?php
include 'db.php';

$title = $_POST['title'];
$amount = $_POST['amount'];
$type = $_POST['type'];
$category = $_POST['category'];

$sql = "INSERT INTO transactions (title, amount, type, category, created_at)
        VALUES ('$title', '$amount', '$type', '$category', NOW())";

if ($conn->query($sql) === TRUE) {
    echo "Transaction added successfully!";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>


