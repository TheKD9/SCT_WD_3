const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");
const pvpBtn = document.getElementById("pvpBtn");
const cpuBtn = document.getElementById("cpuBtn");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let running = true;
let vsComputer = false;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Start game
cells.forEach(cell => cell.addEventListener("click",cellClicked));
restartBtn.addEventListener("click",restartGame);
pvpBtn.onclick = () => setMode(false);
cpuBtn.onclick = () => setMode(true);

function setMode(cpu){
    vsComputer = cpu;
    pvpBtn.classList.toggle("active",!cpu);
    cpuBtn.classList.toggle("active",cpu);
    restartGame();
}

function cellClicked(){
    const index=this.dataset.index;
    if(board[index] !== "" || !running) return;

    makeMove(index,currentPlayer);

    if(checkWinner()) return;
    switchPlayer();
    if(vsComputer && currentPlayer==="O" && running){
        setTimeout(computerMove,400);
    }
}

function makeMove(index,player){
    board[index] = player;
    cells[index].textContent = player;
}

function switchPlayer(){
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner(){
    for(let pattern of winPatterns){
        const [a,b,c] = pattern;
        if(board[a] && board[a] === board[b] && board[a] === board[c]){
            statusText.textContent = `🎉 Player ${board[a]} Wins!`;
            running = false;
            return true;
        }
    }

    if(!board.includes("")){
        statusText.textContent = "🤝 Draw!";
        running = false;
        return true;
    }
    return false;
}

// AI random move
function computerMove(){
    let empty = board.map((v,i)=> v===""? i:null).filter(v=>v!==null);
    let randomIndex = empty[Math.floor(Math.random()*empty.length)];
    makeMove(randomIndex, "O");
    if(checkWinner()) return;
    switchPlayer();
}

function restartGame(){
    board = ["","","","","","","","",""];
    running = true;
    currentPlayer = "X";
    statusText.textContent = "Player X's Turn";
    cells.forEach(cell => cell.textContent ="");
}
