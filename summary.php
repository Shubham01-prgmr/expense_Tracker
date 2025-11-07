<?php
include 'db.php';

$income = $conn->query("SELECT SUM(amount) as total_income FROM transactions WHERE type='income'")->fetch_assoc()['total_income'] ?? 0;
$expense = $conn->query("SELECT SUM(amount) as total_expense FROM transactions WHERE type='expense'")->fetch_assoc()['total_expense'] ?? 0;

$balance = $income - $expense;

echo json_encode([
    "total_income" => (float)$income,
    "total_expense" => (float)$expense,
    "balance" => (float)$balance
]);

$conn->close();
?>
