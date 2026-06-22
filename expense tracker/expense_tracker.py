# Expense Tracker
# Created by RD
# Features:
# - Add, Edit and Delete Expenses
# - Search by Category and Date
# - Category Reports and Statistics
# - Budget Tracker
# - JSON Storage
from datetime import datetime
import json

def save_expenses():
    with open("expenses.json", "w") as file:
        json.dump(expenses, file, indent=4)

try:
    with open("expenses.json", "r") as file:
        expenses = json.load(file)
except (FileNotFoundError, json.JSONDecodeError):
    expenses = []

while True:
    print("\n==== Expense Tracker ====")
    print("1. Add Expense")
    print("2. View Expenses")
    print("3. Total Spending")
    print("4. Edit Expense")
    print("5. Delete Expense")
    print("6. Search by Category")
    print("7. Search by Date")
    print("8. Category Report")
    print("9. Highest Expense")
    print("10. Statistics")
    print("11. Check Budget")
    print("12. Exit")

    choice = input("Enter your choice: ")

    # 1. Add Expense
    if choice == "1":
        category = input("Enter category: ")
        try:
            amount = float(input("Enter amount: ₹"))
        except ValueError:
            print("Invalid amount.")
            continue

        date = input("Press Enter for today's date or enter another date (DD-MM-YYYY): ")
        if date == "":
            date = datetime.now().strftime("%d-%m-%Y")

        expense = {"category": category, "amount": amount, "date": date}
        expenses.append(expense)
        save_expenses()
        print("Expense added successfully!")

    # 2. View Expenses
    elif choice == "2":
        if not expenses:
            print("No expenses found.")
        else:
            print("\n------------------------------------------------")
            print("No   Category       Amount        Date")
            print("------------------------------------------------")
            for i, expense in enumerate(expenses, start=1):
                print(f"{i:<4}{expense['category']:<15}₹{expense['amount']:<13.2f}{expense['date']}")
            print("------------------------------------------------")

    # 3. Total Spending
    elif choice == "3":
        total = sum(exp["amount"] for exp in expenses)
        print(f"Total Spending: ₹{total:.2f}")

    # 4. Edit Expense
    elif choice == "4":
        if not expenses:
            print("No expenses available.")
        else:
            print("\nExpenses:")
            for i, expense in enumerate(expenses, start=1):
                print(f"{i}. {expense['category']} ₹{expense['amount']:.2f} {expense['date']}")

            try:
                num = int(input("Enter expense number to edit: "))
            except ValueError:
                print("Invalid input.")
                continue

            if 1 <= num <= len(expenses):
                new_category = input("Enter new category: ")
                try:
                    new_amount = float(input("Enter new amount: ₹"))
                except ValueError:
                    print("Invalid amount.")
                    continue

                date = input("Press Enter to keep old date or enter new date (DD-MM-YYYY): ")
                expense = expenses[num - 1]
                expense["category"] = new_category
                expense["amount"] = new_amount
                if date != "":
                    expense["date"] = date

                save_expenses()
                print("Expense updated successfully!")
            else:
                print("Invalid expense number.")

    # 5. Delete Expense (updated section)
    elif choice == "5":
        if not expenses:
            print("No expenses available.")
        else:
            for i, expense in enumerate(expenses, start=1):
                print(i, expense["category"], f"₹{expense['amount']}", expense["date"])

            try:
                num = int(input("Enter expense number to delete: "))
            except ValueError:
                print("Invalid input.")
                continue

            if 1 <= num <= len(expenses):
                deleted = expenses.pop(num - 1)
                save_expenses()

                print(
                    f"Deleted: {deleted['category']} "
                    f"₹{deleted['amount']:.2f} "
                    f"on {deleted['date']}"
                )

                if expenses:
                    print("\n------------------------------------------------")
                    print("No   Category       Amount        Date")
                    print("------------------------------------------------")
                    for i, expense in enumerate(expenses, start=1):
                        print(
                            f"{i:<4}"
                            f"{expense['category']:<15}"
                            f"₹{expense['amount']:<13.2f}"
                            f"{expense['date']}"
                        )
                    print("------------------------------------------------")
                else:
                    print("No expenses remaining.")
            else:
                print("Invalid expense number.")

    # 6. Search by Category
    elif choice == "6":
        search = input("Enter category: ")
        found = False
        total = 0
        for expense in expenses:
            if expense["category"].lower() == search.lower():
                print(expense["category"], f"₹{expense['amount']:.2f}", expense["date"])
                total += expense["amount"]
                found = True
        if found:
            print(f"Total {search} Expense: ₹{total:.2f}")
        else:
            print("No expenses found.")

    # 7. Search by Date
    elif choice == "7":
        search_date = input("Enter date (DD-MM-YYYY): ")
        found = False
        total = 0
        for expense in expenses:
            if expense["date"] == search_date:
                print(expense["category"], f"₹{expense['amount']:.2f}", expense["date"])
                total += expense["amount"]
                found = True
        if found:
            print(f"Total Expense on {search_date}: ₹{total:.2f}")
        else:
            print("No expenses found.")

    # 8. Category Report
    elif choice == "8":
        report = {}
        for expense in expenses:
            category = expense["category"]
            report[category] = report.get(category, 0) + expense["amount"]

        print("\nCategory Report:")
        for category, total in report.items():
            print(f"{category}: ₹{total:.2f}")

    # 9. Highest Expense
    elif choice == "9":
        if not expenses:
            print("No expenses available.")
        else:
            highest = max(expenses, key=lambda x: x["amount"])
            print("\nHighest Expense:")
            print("Category:", highest["category"])
            print(f"Amount: ₹{highest['amount']:.2f}")
            print("Date:", highest["date"])

    # 10. Statistics
    elif choice == "10":
        if not expenses:
            print("No expenses available.")
        else:
            total = sum(exp["amount"] for exp in expenses)
            average = total / len(expenses)
            print("\nStatistics")
            print("Transactions:", len(expenses))
            print(f"Total Spending: ₹{total:.2f}")
            print(f"Average Expense: ₹{average:.2f}")

    # 11. Budget tracker
    elif choice == "11":
        try:
            budget = float(input("Enter your monthly budget: ₹"))
        except ValueError:
            print("Invalid budget.")
            continue

        total = sum(exp["amount"] for exp in expenses)
        print(f"Total Spending: ₹{total:.2f}")
        if total > budget:
            print(f"Budget exceeded by ₹{total - budget:.2f}")
        else:
            print(f"Remaining budget: ₹{budget - total:.2f}")

    # 12. Exit
    elif choice == "12":
        print("Thank you for using Expense Tracker!")
        break

    else:
        print("Invalid choice!")
