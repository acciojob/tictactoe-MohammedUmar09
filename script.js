//your JS code here. If required.
function startFunc(player1, player2){
	let count=0;
	let gameOver = false;
	let currentPlayer = player1;
	
	let heading = document.querySelector(".message");
	heading.innerHTML = `${currentPlayer}, you'r up`;
	
	
		let grid = document.getElementById("grid");
		grid.innerHTML = `
		<div class="row" id="row-1">
			<div class="cell" id="1"><div class="symbol">1</div></div>
			<div class="cell" id="2"><div class="symbol">2</div></div>
			<div class="cell" id="3"><div class="symbol">3</div></div>
		</div>
		
		<div class="row" id="row-2">
			<div class="cell" id="4"><div class="symbol">4</div></div>
			<div class="cell" id="5"><div class="symbol">5</div></div>
			<div class="cell" id="6"><div class="symbol">6</div></div>
		</div>
	
		<div class="row" id="row-3">
			<div class="cell" id="7"><div class="symbol">7</div></div>
			<div class="cell" id="8"><div class="symbol">8</div></div>
			<div class="cell" id="9"><div class="symbol">9</div></div>
		</div>
		`;

	let cells = document.querySelectorAll(".cell");

	cells.forEach((cell) => {
		cell.addEventListener("click", playGame);
	});
}

function playGame(event){
	if(gameOver) return;

	let cell = event.target;
}