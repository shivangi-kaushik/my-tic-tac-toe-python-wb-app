# Import Flask tools for web server, HTML rendering, and JSON APIs
from flask import Flask, render_template, request, jsonify # pyright: ignore[reportMissingImports]
import random  # Used for random AI moves

# Create Flask app object
app = Flask(__name__)

# Function to check if a player has won
def check_winner(board, p):
    # All possible winning combinations (rows, columns, diagonals)
    wins = [
        (0,1,2),(3,4,5),(6,7,8),
        (0,3,6),(1,4,7),(2,5,8),
        (0,4,8),(2,4,6)
    ]
    # Return True if any winning combo is filled by the same player
    return any(board[a]==board[b]==board[c]==p for a,b,c in wins)

# Home page route → loads index.html
@app.route("/")
def index():
    return render_template("index.html")

# API route → handles AI move requests from JavaScript
@app.route("/move", methods=["POST"])
def move():
    # Get JSON data sent from frontend
    data = request.json
    board = data["board"]
    difficulty = data["difficulty"]

    # Function that decides AI move
    def ai_move():
        # HARD/MEDIUM: Try to WIN or BLOCK
        if difficulty != "easy":
            # Step 1: Try to win
            for i in range(9):
                if board[i] == "":
                    board[i] = "O"
                    if check_winner(board, "O"):
                        return i
                    board[i] = ""

            # Step 2: Try to block player
            for i in range(9):
                if board[i] == "":
                    board[i] = "X"
                    if check_winner(board, "X"):
                        board[i] = "O"
                        return i
                    board[i] = ""

        # EASY / fallback → Random move
        empty = [i for i in range(9) if board[i] == ""]
        return random.choice(empty)

    # Return AI selected index as JSON
    return jsonify({"index": ai_move()})

# Start the Flask server
if __name__ == "__main__":
    app.run(debug=True)
