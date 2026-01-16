// Store board values (9 cells)
let board = ["","","","","","","","",""];

// Score counters
let you = 0;
let ai = 0;

// Flag to stop game when over
let gameOver = false;

// Get HTML elements
const grid = document.getElementById("board");
const status = document.getElementById("status");

// Check if a player has won
function checkWinner(p){
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return wins.some(w => w.every(i => board[i] === p));
}

// Check if board is full
function isDraw(){
  return board.every(c => c !== "");
}

// Draw the board UI
function draw(){
  grid.innerHTML="";  // Clear old board

  board.forEach((v,i)=>{
    let b = document.createElement("button"); // Create button
    b.className="cell";                      // Add style class
    b.textContent = v;                      // Show X / O
    b.onclick = () => move(i);              // Attach click event
    grid.appendChild(b);
  });
}

// Handle player move
function move(i){
  if(board[i]!="" || gameOver) return;

  // Player plays X
  board[i]="X";
  draw();

  // Check if player won
  if(checkWinner("X")){
    status.textContent="🎉 You Win!";
    you++;
    document.getElementById("you").textContent=you;
    gameOver=true;
    return;
  }

  // Check draw
  if(isDraw()){
    status.textContent="🤝 Draw!";
    gameOver=true;
    return;
  }

  // Send board & difficulty to backend AI
  fetch("/move",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      board: board,
      difficulty: document.getElementById("difficulty").value
    })
  })
  .then(r=>r.json())
  .then(d=>{
    // AI plays O
    board[d.index]="O";
    draw();

    // Check AI win
    if(checkWinner("O")){
      status.textContent="💻 AI Wins!";
      ai++;
      document.getElementById("ai").textContent=ai;
      gameOver=true;
      return;
    }

    // Check draw
    if(isDraw()){
      status.textContent="🤝 Draw!";
      gameOver=true;
    }
  });
}

// Restart game (keep scores)
function restart(){
  board=["","","","","","","","",""];
  gameOver=false;
  status.textContent="Your Turn";
  draw();
}

// Quit game
function quit(){
  alert("Thanks for playing! 👋");
  window.close();
}

// Initial render
draw();
