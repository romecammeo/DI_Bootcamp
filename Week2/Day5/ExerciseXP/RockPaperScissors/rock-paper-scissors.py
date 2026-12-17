from game import Game


def get_user_menu_choice():
    """Return a valid menu selection (1, 2, or 3)."""
    while True:
        print("\n1. Play a new game\n2. Show scores\n3. Quit")
        choice = input("Choose an option: ").strip()
        if choice in ("1", "2", "3"):
            return choice
        print("Invalid menu option. Please choose 1, 2, or 3.")


def print_results(results):
    """Display the final scores and thank the player."""
    print(f"Wins: {results['win']}, Losses: {results['loss']}, Draws: {results['draw']}")
    print("Thank you for playing!")


def main():
    results = {"win": 0, "loss": 0, "draw": 0}

    while True:
        choice = get_user_menu_choice()
        if choice == "1":
            game = Game()
            result = game.play()
            results[result] += 1
        elif choice == "2":
            print(f"Wins: {results['win']}, Losses: {results['loss']}, Draws: {results['draw']}")
        else:
            print_results(results)
            break


if __name__ == "__main__":
    main()
