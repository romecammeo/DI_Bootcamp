from anagram_checker import AnagramChecker


def main():
    checker = AnagramChecker()

    while True:
        print("\n1. Enter a word\n2. Exit")
        choice = input("Choose an option: ").strip()
        if choice == "2":
            print("Goodbye!")
            break
        if choice != "1":
            print("Invalid menu option.")
            continue

        word = input("Enter a word: ").strip()
        if len(word.split()) != 1 or not word.isalpha():
            print("Please enter a single word containing only letters.")
            continue

        print(f'YOUR WORD: "{word.upper()}"')
        if checker.is_valid_word(word):
            print("This is a valid English word.")
            anagrams = checker.get_anagrams(word)
            print("Anagrams for your word: " + (", ".join(anagrams) or "None found."))
        else:
            print("This is not a valid English word.")


if __name__ == "__main__":
    main()
