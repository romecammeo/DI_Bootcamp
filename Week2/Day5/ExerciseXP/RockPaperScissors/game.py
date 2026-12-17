import random


class Game:
    def get_user_item(self):
        """Ask until the player enters a valid choice."""
        while True:
            user_item = input("Choose rock, paper, or scissors: ").strip().lower()
            if user_item not in ("rock", "paper", "scissors"):
                print("Invalid choice. Try again.")
                continue
            return user_item

    def get_computer_item(self):
        """Return one randomly selected choice."""
        return random.choice(["rock", "paper", "scissors"])

    def get_game_result(self, user_item, computer_item):
        """Return win, draw, or loss from the player's perspective."""
        if user_item == computer_item:
            return "draw"
        if user_item == "rock" and computer_item == "scissors":
            return "win"
        if user_item == "paper" and computer_item == "rock":
            return "win"
        if user_item == "scissors" and computer_item == "paper":
            return "win"
        return "loss"

    def play(self):
        """Play one round, display it, and return its result."""
        user_item = self.get_user_item()
        computer_item = self.get_computer_item()
        result = self.get_game_result(user_item, computer_item)
        print(f"You chose {user_item}; the computer chose {computer_item}. Result: {result}.")
        return result
