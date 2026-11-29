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
	
	let cell = event.target;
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

	let heading = document.querySelector(".message");
	heading.innerHTML = `${currentPlayer}, you'r up`;
}