def display_board(board):
    for index, row in enumerate(board):
        print(" | ".join(row))
        if index < 2:
            print("---------")


def player_input(board, player):
    while True:
        try:
            row = int(input(f"Player {player}, choose a row (1-3): ")) - 1
            column = int(input("Choose a column (1-3): ")) - 1
        except ValueError:
            print("Please enter numbers.")
            continue
        if not (0 <= row < 3 and 0 <= column < 3):
            print("Choose a row and column from 1 to 3.")
        elif board[row][column] != " ":
            print("That square is already taken.")
        else:
            return row, column


def check_win(board, player):
    return (
        (board[0][0] == player and board[0][1] == player and board[0][2] == player)
        or (board[1][0] == player and board[1][1] == player and board[1][2] == player)
        or (board[2][0] == player and board[2][1] == player and board[2][2] == player)
        or (board[0][0] == player and board[1][0] == player and board[2][0] == player)
        or (board[0][1] == player and board[1][1] == player and board[2][1] == player)
        or (board[0][2] == player and board[1][2] == player and board[2][2] == player)
        or (board[0][0] == player and board[1][1] == player and board[2][2] == player)
        or (board[0][2] == player and board[1][1] == player and board[2][0] == player)
    )


def check_tie(board):
    return all(cell != " " for row in board for cell in row) and not (
        check_win(board, "X") or check_win(board, "O")
    )


def play():
    board = [[" ", " ", " "], [" ", " ", " "], [" ", " ", " "]]
    player = "X"
    while True:
        display_board(board)
        row, column = player_input(board, player)
        board[row][column] = player
        if check_win(board, player):
            display_board(board)
            print(f"Player {player} wins!")
            break
        if check_tie(board):
            display_board(board)
            print("It's a tie!")
            break
        if player == "X":
            player = "O"
        else:
            player = "X"


if __name__ == "__main__":
    play()
