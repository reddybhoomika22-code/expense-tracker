const form = document.getElementById("transactionForm");

const descriptionInput =
    document.getElementById("description");

const amountInput =
    document.getElementById("amount");

const typeInput =
    document.getElementById("type");

const categoryInput =
    document.getElementById("category");

const balanceElement =
    document.getElementById("balance");

const incomeElement =
    document.getElementById("income");

const expenseElement =
    document.getElementById("expense");

const transactionList =
    document.getElementById("transactionList");


// Get saved transactions

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];


// Add transaction

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const transaction = {

        id: Date.now(),

        description:
            descriptionInput.value.trim(),

        amount:
            Number(amountInput.value),

        type:
            typeInput.value,

        category:
            categoryInput.value
    };


    transactions.push(transaction);

    saveTransactions();

    displayTransactions();

    updateSummary();

    form.reset();
});


// Save transactions

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}


// Display transactions

function displayTransactions() {

    transactionList.innerHTML = "";


    if (transactions.length === 0) {

        transactionList.innerHTML =
            '<p class="empty">No transactions yet.</p>';

        return;
    }


    transactions
        .slice()
        .reverse()
        .forEach(function(transaction) {

            const item =
                document.createElement("div");

            item.className =
                `transaction ${transaction.type}`;


            const sign =
                transaction.type === "income"
                    ? "+"
                    : "-";


            const amountClass =
                transaction.type === "income"
                    ? "amount-income"
                    : "amount-expense";


            item.innerHTML = `

                <div class="transaction-info">

                    <h3>
                        ${escapeHTML(transaction.description)}
                    </h3>

                    <small>
                        ${escapeHTML(transaction.category)}
                    </small>

                </div>


                <div class="transaction-right">

                    <span class="${amountClass}">
                        ${sign} ₹${transaction.amount.toFixed(2)}
                    </span>

                    <button
                        class="delete-btn"
                        onclick="deleteTransaction(${transaction.id})"
                    >
                        Delete
                    </button>

                </div>
            `;


            transactionList.appendChild(item);
        });
}


// Delete transaction

function deleteTransaction(id) {

    transactions =
        transactions.filter(function(transaction) {

            return transaction.id !== id;

        });


    saveTransactions();

    displayTransactions();

    updateSummary();
}


// Update balance, income and expenses

function updateSummary() {

    let income = 0;

    let expense = 0;


    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {

            income += transaction.amount;

        } else {

            expense += transaction.amount;

        }

    });


    const balance = income - expense;


    balanceElement.textContent =
        `₹${balance.toFixed(2)}`;

    incomeElement.textContent =
        `₹${income.toFixed(2)}`;

    expenseElement.textContent =
        `₹${expense.toFixed(2)}`;
}


// Prevent HTML injection

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// Load data when page opens

displayTransactions();

updateSummary();