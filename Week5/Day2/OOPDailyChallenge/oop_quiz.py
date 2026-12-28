"""Daily Challenge: OOP Quiz and Deck of Cards."""

# 1. Class: a definition of a type, specifying its data and behavior.
# 2. Instance: an individual object created from a class.
# 3. Encapsulation: grouping data and methods and controlling access to internal state.
# 4. Abstraction: exposing essential behavior while hiding implementation details.
# 5. Inheritance: defining a class based on another class, reusing or extending behavior.
# 6. Multiple inheritance: inheriting from more than one parent class.
# 7. Polymorphism: using a common interface with objects that implement it differently.
# 8. MRO: the order Python searches classes for attributes and methods.
#    Python uses C3 linearization, which can be inspected with Class.mro().

import random


class Card:
    def __init__(self, suit, value):
        self.suit = suit
        self.value = value

    def __str__(self):
        return f"{self.value} of {self.suit}"


class Deck:
    def __init__(self):
        self.cards = []
        self.shuffle()

    def shuffle(self):
        suits = ["Hearts", "Diamonds", "Clubs", "Spades"]
        values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
        self.cards = [Card(suit, value) for suit in suits for value in values]
        random.shuffle(self.cards)

    def deal(self):
        if not self.cards:
            return None
        return self.cards.pop()


if __name__ == "__main__":
    deck = Deck()
    assert len(deck.cards) == 52
    assert len({(card.suit, card.value) for card in deck.cards}) == 52
    card = deck.deal()
    print("Dealt:", card)
    assert len(deck.cards) == 51
    assert card not in deck.cards
    for _ in range(51):
        assert deck.deal() is not None
    assert deck.deal() is None
    deck.shuffle()
    assert len(deck.cards) == 52
    assert len({(card.suit, card.value) for card in deck.cards}) == 52
    print("All deck checks passed.")
