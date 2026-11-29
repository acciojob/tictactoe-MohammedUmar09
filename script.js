//your JS code here. If required.
let gameOver = false;
let player1 = "";
let player2 = "";
let currentPlayer = "";

let count = 0;

function startFunc(p1, p2){ 

	count = 0;
	player1 = p1;
	player2 = p2;
	gameOver = false;
	
	currentPlayer = player1;
	
	let heading = document.querySelector(".message");
	heading.innerHTML = `${currentPlayer}, you'r up`;
	
	
		let grid = document.getElementById("grid");
		grid.innerHTML = `
		<div class="row" id="row-1">
			<div class="cell" id="1"><div class="symbol"></div></div>
			<div class="cell" id="2"><div class="symbol"></div></div>
			<div class="cell" id="3"><div class="symbol"></div></div>
		</div>
		
		<div class="row" id="row-2">
			<div class="cell" id="4"><div class="symbol"></div></div>
			<div class="cell" id="5"><div class="symbol"></div></div>
			<div class="cell" id="6"><div class="symbol"></div></div>
		</div>
	
		<div class="row" id="row-3">
			<div class="cell" id="7"><div class="symbol"></div></div>
			<div class="cell" id="8"><div class="symbol"></div></div>
			<div class="cell" id="9"><div class="symbol"></div></div>
		</div>
		`;

	let cells = document.querySelectorAll(".cell");

	//Adding click event to every cell of the grid
	cells.forEach((cell) => {
		cell.addEventListener("click", playGame);
	});
}

function playGame(event){
	if(gameOver) return;
	
	let cell = event.currentTarget;
	if(cell.querySelector(".symbol").innerHTML != "") return;
	
	if(count%2 == 0){
		cell.querySelector(".symbol").innerHTML = "X";
		currentPlayer = player2;
	}
	else{
		cell.querySelector(".symbol").innerHTML = "O";
		currentPlayer = player1;
	}
	count++;
	
	let symbol = cell.querySelector(".symbol").innerHTML;
	let movingPlayer = symbol === "X" ? player1 : player2;
	let heading = document.querySelector(".message");

	//check Winner
	if(checkWinner()){
		heading.innerHTML = `${movingPlayer}, congratulations you won!👏👏`;
		gameOver = true;
		return;
	}
	//Draw
	if(count == 9){
		heading.innerHTML = `It's a draw🃏!`;
		gameOver = true;
		return;
	}

	//switch player
	heading.innerHTML = `${currentPlayer}, you'r up`;
	
}

let winningCombinations = [
		[1, 2, 3],
	    [4, 5, 6],
	    [7, 8, 9],
	    [1, 4, 7],
	    [2, 5, 8],
	    [3, 6, 9],
	    [1, 5, 9],
	    [3, 5, 7]
	];

function checkWinner(){
	for(let combination of winningCombinations){
		let [a,b,c] = combination;
		
		let cell1 = document.getElementById(a).querySelector(".symbol").innerHTML;
		let cell2 = document.getElementById(b).querySelector(".symbol").innerHTML;
		let cell3 = document.getElementById(c).querySelector(".symbol").innerHTML;
	
		if(cell1 != "" && cell1===cell2 && cell2===cell3){
			document.getElementById(a).style.backgroundColor = "red";
			document.getElementById(b).style.backgroundColor = "red";
			document.getElementById(c).style.backgroundColor = "red";
			
			return true;
		}
	}
	return false;
}