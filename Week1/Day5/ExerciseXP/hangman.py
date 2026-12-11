import random

wordslist = ['correction', 'childish', 'beach', 'python', 'assertive',
             'interference', 'complete', 'share', 'credit card', 'rush', 'south']


def display_gallows(wrong_guesses):
    head = 'O' if wrong_guesses >= 1 else ' '
    body = '|' if wrong_guesses >= 2 else ' '
    left_arm = '/' if wrong_guesses >= 3 else ' '
    right_arm = '\\' if wrong_guesses >= 4 else ' '
    left_leg = '/' if wrong_guesses >= 5 else ' '
    right_leg = '\\' if wrong_guesses >= 6 else ' '
    print(f' +---+\n |   |\n {head}   |\n{left_arm}{body}{right_arm}  |\n{left_leg} {right_leg}  |\n     |\n=======')


def play():
    word = random.choice(wordslist)
    hidden_word = []
    for letter in word:
        if letter == ' ':
            hidden_word.append(' ')
        else:
            hidden_word.append('*')

    guessed_letters = []
    wrong_guesses = 0

    while True:
        display_gallows(wrong_guesses)
        print('Word:', ''.join(hidden_word))
        print('Guessed letters:', ', '.join(guessed_letters))
        guess = input('Guess a letter: ').strip().lower()

        if len(guess) != 1 or not guess.isascii() or not guess.isalpha():
            print('Enter one letter from a to z.')
            continue
        if guess in guessed_letters:
            print('You already guessed that letter.')
            continue
        guessed_letters.append(guess)

        if guess in word:
            for i in range(len(word)):
                if word[i] == guess:
                    hidden_word[i] = guess
        else:
            wrong_guesses += 1
            print(f'Wrong guess! {6 - wrong_guesses} guesses left.')

        if '*' not in hidden_word:
            print('You won! The word was:', word)
            break
        if wrong_guesses == 6:
            display_gallows(wrong_guesses)
            print('Game over! The word was:', word)
            break


if __name__ == '__main__':
    play()
