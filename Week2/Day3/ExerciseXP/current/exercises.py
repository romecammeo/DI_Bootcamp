import random
import string
from datetime import datetime
from faker import Faker


# Exercise 1: Currencies
class Currency:
    def __init__(self, currency, amount):
        self.currency = currency
        self.amount = amount

    def __str__(self):
        label = self.currency if self.amount == 1 else self.currency + "s"
        return f"{self.amount} {label}"

    def __repr__(self):
        return str(self)

    def __int__(self):
        return int(self.amount)

    def __add__(self, other):
        if isinstance(other, Currency):
            if self.currency != other.currency:
                raise TypeError(
                    f"Cannot add between Currency type <{self.currency}> and <{other.currency}>"
                )
            return self.amount + other.amount
        if isinstance(other, (int, float)):
            return self.amount + other
        return NotImplemented

    def __iadd__(self, other):
        result = self + other
        self.amount = result
        return self


# Exercise 3: Random string
def random_string():
    result = ""
    for _ in range(5):
        result += random.choice(string.ascii_letters)
    return result


# Exercise 4: Current date
def display_current_date():
    print(datetime.now().date())


# Exercise 5: Time until January 1st
def display_time_until_new_year():
    now = datetime.now()
    next_year = datetime(now.year + 1, 1, 1)
    remaining = next_year - now
    print(f"Time until January 1st: {remaining}")


# Exercise 6: Birthday and minutes
def display_minutes_lived(birthdate):
    birthday = datetime.strptime(birthdate, "%Y-%m-%d")
    minutes = int((datetime.now() - birthday).total_seconds() / 60)
    print(f"You have lived approximately {minutes} minutes.")


# Exercise 7: Faker
faker = Faker()
users = []


def add_users(number):
    for _ in range(number):
        user = {
            "name": faker.name(),
            "address": faker.address(),
            "language_code": faker.language_code(),
        }
        users.append(user)


if __name__ == "__main__":
    c1 = Currency("dollar", 5)
    c2 = Currency("dollar", 10)
    c3 = Currency("shekel", 1)
    c4 = Currency("shekel", 10)
    print(c1)
    print(int(c1))
    print(repr(c1))
    print(c1 + 5)
    print(c1 + c2)
    print(c1)
    c1 += 5
    print(c1)
    c1 += c2
    print(c1)
    # print(c1 + c3)  # Raises the requested TypeError.
    print(random_string())
    display_current_date()
    display_time_until_new_year()
    display_minutes_lived("2000-01-01")
    add_users(5)
    print(users)
