document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("transactionForm");
  const transactionList = document.getElementById("transactionList");
  const totalIncome = document.getElementById("totalIncome");
  const totalExpense = document.getElementById("totalExpense");
  const balance = document.getElementById("balance");

  // Fetch all transactions from backend
  fetchTransactions();

  function fetchTransactions() {
    fetch("get_transactions.php")
      .then(res => res.json())
      .then(data => {
        transactionList.innerHTML = "";
        let income = 0, expense = 0;

        data.forEach(tran => {
          const li = document.createElement("li");
          li.classList.add(tran.type);

          li.innerHTML = `
            ${tran.title} - ₹${tran.amount} (${tran.type})
            <button class="delete-btn" data-id="${tran.id}">Delete</button>
          `;

          transactionList.appendChild(li);

          if (tran.type === "income") income += parseFloat(tran.amount);
          else expense += parseFloat(tran.amount);
        });

        totalIncome.textContent = income;
        totalExpense.textContent = expense;
        balance.textContent = income - expense;

        // Delete button listener
        document.querySelectorAll(".delete-btn").forEach(btn => {
          btn.addEventListener("click", e => {
            const id = e.target.getAttribute("data-id");
            deleteTransaction(id);
          });
        });
      })
      .catch(err => console.error("Error fetching transactions:", err));
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;
    const type = document.querySelector('input[name="type"]:checked').value;
    const category = document.getElementById("category").value;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("amount", amount);
    formData.append("type", type);
    formData.append("category", category);

    fetch("add_transaction.php", {
      method: "POST",
      body: formData,
    })
      .then(res => res.text())
      .then(() => {
        form.reset();
        fetchTransactions();
      })
      .catch(err => console.error("Error adding transaction:", err));
  });

  function deleteTransaction(id) {
    fetch("delete_transaction.php?id=" + id)
      .then(res => res.text())
      .then(() => fetchTransactions())
      .catch(err => console.error("Error deleting:", err));
  }
});
