 let currentPlayer = 'X';
 let gameBoard = ["", "", "", "", "", "", "", "", ""];
 let gameActive = true;
 const winPatterns = [
    [0,1,2],
    [3,4,5], 
    [6,7,8],
    [0,3,6], 
    [1,4,7], 
    [2,5,8],
    [0,4,8], 
    [2,4,6],
 ];


 const boxes = document.querySelectorAll('.box');
 const currentPlayerDisplay = document.getElementById('current-player');
 const resultMessage = document.getElementById('result-message');
 const resetBtn = document.getElementById('reset-game');
 const newGameBtn = document.getElementById('new-game');

 if(boxes && boxes.length !== 0) {
    boxes.forEach((boxes, index) => {
      boxes.addEventListener('click', () =>{
         handleBoxClick(index);
      });
    });
 }

 function handleBoxClick(index){
   if(gameBoard[index] !== "" || !gameActive){
      return;
   }
   gameBoard[index] = currentPlayer;
   boxes[index].innerText = currentPlayer;
   boxes[index].disabled = true;

   checkWinner();
}

function checkWinner(){
   let hasWon = false;

   for(let pattern of winPatterns){
      const [a, b, c] = pattern;
      if (gameBoard[a] === '' || gameBoard[b] === '' || gameBoard[c] === ''){

         continue;

      }
      if(gameBoard[a] === gameBoard[b] && gameBoard[b] === gameBoard[c]){
         showWinner(gameBoard[a]);
         hasWon = true;
         break;

            }

    }

if(!hasWon){
   if(!gameBoard.includes('')){
         showTie();
         } else{

         switchPlayer();
         }
   }
}
function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    currentPlayerDisplay.innerText = currentPlayer;
}

function showWinner(winner) {
    resultMessage.innerText = ` Player ${winner} Wins!`;
    resultMessage.classList.remove('hidden');
    gameActive = false;
    newGameBtn.classList.remove('hidden');
    resetBtn.classList.add('hidden');
}

function showTie() {
    resultMessage.innerText = ` It's a Tie!`;
    resultMessage.classList.remove('hidden');
    gameActive = false;
    newGameBtn.classList.remove('hidden');
    resetBtn.classList.add('hidden');
}
function resetGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayerDisplay.innerText = currentPlayer;
    resultMessage.innerText = '';
    resultMessage.classList.add('hidden');
    newGameBtn.classList.add('hidden');
    resetBtn.classList.remove('hidden');

    
    boxes.forEach(box => {
        box.innerText = '';
        box.disabled = false;
    });
}

resetBtn.addEventListener('click', resetGame);
newGameBtn.addEventListener('click', resetGame);


 
 
