import random


def find_pairs(numbers, target):
    seen = set()
    pairs = set()

    for number in numbers:
        needed = target - number
        if needed in seen:
            pair = (min(number, needed), max(number, needed))
            pairs.add(pair)
        seen.add(number)

    return pairs


if __name__ == "__main__":
    list_of_numbers = [random.randint(0, 10000) for _ in range(20000)]
    target_number = 3728

    pairs = find_pairs(list_of_numbers, target_number)
    for first, second in sorted(pairs):
        print(f"{first} and {second} sum to {target_number}")
    print(f"Total unique pairs: {len(pairs)}")
