"""School Supply Budget Planner - simple command-line Python version."""

def money(amount):
    return f"PHP {amount:,.2f}"


def main():
    print("\nSCHOOL SUPPLY BUDGET PLANNER")
    try:
        budget = float(input("Enter your budget: PHP "))
        if budget < 0:
            raise ValueError
    except ValueError:
        print("Please enter a valid budget of zero or more.")
        return

    supplies = []
    while True:
        print("\n1. Add supply   2. View list   3. Change budget   4. Exit")
        choice = input("Choose an option: ").strip()
        if choice == "1":
            name = input("Supply name: ").strip()
            try:
                price = float(input("Price per item: PHP "))
                quantity = int(input("Quantity: "))
                if not name or price <= 0 or quantity < 1:
                    raise ValueError
            except ValueError:
                print("Enter a name, a price above zero, and a whole quantity above zero.")
                continue
            supplies.append({"name": name, "price": price, "quantity": quantity})
            print(f"Added {name}.")
        elif choice == "2":
            total = sum(item["price"] * item["quantity"] for item in supplies)
            print("\nSHOPPING LIST")
            if not supplies:
                print("No supplies added yet.")
            for number, item in enumerate(supplies, 1):
                subtotal = item["price"] * item["quantity"]
                print(f"{number}. {item['name']} — {item['quantity']} x {money(item['price'])} = {money(subtotal)}")
            remaining = budget - total
            print(f"Total: {money(total)} | Remaining: {money(remaining)}")
            print("Within budget." if remaining >= 0 else "Over budget.")
        elif choice == "3":
            try:
                new_budget = float(input("New budget: PHP "))
                if new_budget < 0:
                    raise ValueError
                budget = new_budget
                print("Budget updated.")
            except ValueError:
                print("Enter a valid budget of zero or more.")
        elif choice == "4":
            print("Goodbye!")
            break
        else:
            print("Choose 1, 2, 3, or 4.")


if __name__ == "__main__":
    main()
