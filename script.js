const gameBoard = document.querySelector('.game-board');
const restartBtn = document.getElementById('restartBtn');

// Images for the card backs
const cardImages = [
  './assets/strawberry.png',
  './assets/apple.png',
  './assets/orange.png',
  './assets/grape.png',
  './assets/watermelon.png',
  './assets/lemon.png',
  './assets/cherry.png',
  './assets/kiwi.png'
];


let cardsArray = [...cardImages,...cardImages];

// Shuffle cards
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

//  game board
function createBoard() {
  gameBoard.innerHTML = ''; 
  shuffle(cardsArray).forEach((imagesrc) => {
    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back"><img src="${imagesrc}" alt="fruit"></div>
      </div>
    `;

    
    card.addEventListener('click', () => flipCard(card));
    gameBoard.appendChild(card);
  });
}

let flippedCards = [];
let lockBoard = false;
let matchedpairs=0;

// card flip
function flipCard(card) {
  if (lockBoard) return; 
  if (card.classList.contains('flip')) return; 

  card.classList.add('flip');
  flippedCards.push(card);

  
  if (flippedCards.length === 2) {
    checkForMatch();
  }
}

// Check if two flipped cards match
function checkForMatch() {
  const [card1, card2] = flippedCards;
  const img1 = card1.querySelector('.card-back img').src;
  const img2 = card2.querySelector('.card-back img').src;

  if (img1 === img2) {
    matchedpairs ++;
    flippedCards = [];
  if(matchedpairs== cardImages.length){

  setTimeout(() => {
    alert('Congrats!you have matched all the fruits');
  }, 500);
  }
}else{
    lockBoard = true;
    setTimeout(() => {
      card1.classList.remove('flip');
      card2.classList.remove('flip');
      flippedCards = [];
      lockBoard = false;
    }, 1000);
  }
}

// Restart button
restartBtn.addEventListener('click', () => {
  flippedCards = [];
  matchedpairs=0;
  createBoard();
});


createBoard();