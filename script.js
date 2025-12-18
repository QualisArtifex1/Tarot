(() => {
  // List of available card faces. Each entry holds a display name and the corresponding image path.
  const cardFaces = [
    { name: 'Ace of Cups', img: 'cards/ace_of_cups.jpg' },
    { name: 'Ace of Pentacles', img: 'cards/ace_of_pentacles.jpg' },
    { name: 'Ace of Swords', img: 'cards/ace_of_swords.jpg' },
    { name: 'Ace of Wands', img: 'cards/ace_of_wands.jpg' },
    { name: 'Death', img: 'cards/death.jpg' },
    { name: 'Eight of Cups', img: 'cards/eight_of_cups.jpg' },
    { name: 'Eight of Pentacles', img: 'cards/eight_of_pentacles.jpg' },
    { name: 'Eight of Swords', img: 'cards/eight_of_swords.jpg' },
    { name: 'Eight of Wands', img: 'cards/eight_of_wands.jpg' },
    { name: 'Five of Cups', img: 'cards/five_of_cups.jpg' }
    ,
    // Newly added cards
    { name: 'Five of Pentacles', img: 'cards/five_of_pentacles.jpg' },
    { name: 'Five of Swords', img: 'cards/five_of_swords.jpg' },
    { name: 'Five of Wands', img: 'cards/five_of_wands.jpg' },
    { name: 'Four of Cups', img: 'cards/four_of_cups.jpg' },
    { name: 'Four of Pentacles', img: 'cards/four_of_pentacles.jpg' },
    { name: 'Four of Swords', img: 'cards/four_of_swords.jpg' },
    { name: 'Four of Wands', img: 'cards/four_of_wands.jpg' },
    { name: 'Judgement', img: 'cards/judgement.jpg' },
    { name: 'Justice', img: 'cards/justice.jpg' },
    { name: 'King of Cups', img: 'cards/king_of_cups.jpg' },
    { name: 'King of Pentacles', img: 'cards/king_of_pentacles.jpg' },
    { name: 'King of Swords', img: 'cards/king_of_swords.jpg' },
    { name: 'King of Wands', img: 'cards/king_of_wands.jpg' },
    { name: 'Knight of Cups', img: 'cards/knight_of_cups.jpg' },
    { name: 'Knight of Pentacles', img: 'cards/knight_of_pentacles.jpg' },
    { name: 'Knight of Swords', img: 'cards/knight_of_swords.jpg' },
    { name: 'Knight of Wands', img: 'cards/knight_of_wands.jpg' },
    { name: 'Nine of Cups', img: 'cards/nine_of_cups.jpg' },
    { name: 'Nine of Pentacles', img: 'cards/nine_of_pentacles.jpg' },
    { name: 'Nine of Swords', img: 'cards/nine_of_swords.jpg' },
    // Batch of additional cards
    { name: 'Nine of Wands', img: 'cards/nine_of_wands.jpg' },
    { name: 'Page of Cups', img: 'cards/page_of_cups.jpg' },
    { name: 'Page of Pentacles', img: 'cards/page_of_pentacles.jpg' },
    { name: 'Page of Swords', img: 'cards/page_of_swords.jpg' },
    { name: 'Page of Wands', img: 'cards/page_of_wands.jpg' },
    { name: 'Queen of Cups', img: 'cards/queen_of_cups.jpg' },
    { name: 'Queen of Pentacles', img: 'cards/queen_of_pentacles.jpg' },
    { name: 'Queen of Swords', img: 'cards/queen_of_swords.jpg' },
    { name: 'Queen of Wands', img: 'cards/queen_of_wands.jpg' },
    { name: 'Seven of Cups', img: 'cards/seven_of_cups.jpg' },
    { name: 'Seven of Pentacles', img: 'cards/seven_of_pentacles.jpg' },
    { name: 'Seven of Swords', img: 'cards/seven_of_swords.jpg' },
    { name: 'Seven of Wands', img: 'cards/seven_of_wands.jpg' },
    { name: 'Six of Cups', img: 'cards/six_of_cups.jpg' },
    { name: 'Six of Pentacles', img: 'cards/six_of_pentacles.jpg' },
    { name: 'Six of Swords', img: 'cards/six_of_swords.jpg' },
    { name: 'Six of Wands', img: 'cards/six_of_wands.jpg' },
    { name: 'Strength', img: 'cards/strength.jpg' },
    { name: 'Temperance', img: 'cards/temperence.jpg' },
    { name: 'Ten of Cups', img: 'cards/ten_of_cups.jpg' },
    { name: 'Ten of Pentacles', img: 'cards/ten_of_pentacles.jpg' },
    { name: 'Ten of Swords', img: 'cards/ten_of_swords.jpg' },
    { name: 'Ten of Wands', img: 'cards/ten_of_wands.jpg' },
    { name: 'The Magician', img: 'cards/the_magician.jpg' },
    { name: 'The Chariot', img: 'cards/the_chariot.jpg' },
    { name: 'The Devil', img: 'cards/the_devil.jpg' },
    { name: 'The Emperor', img: 'cards/the_emperor.jpg' },
    { name: 'The Empress', img: 'cards/the_empress.jpg' },
    { name: 'The Fool', img: 'cards/the_fool.jpg' },
    { name: 'The Hanged Man', img: 'cards/the_hanged_man.jpg' },
    { name: 'The Hermit', img: 'cards/the_hermit.jpg' },
    { name: 'The Hierophant', img: 'cards/the_hierophant.jpg' },
    { name: 'The High Priestess', img: 'cards/the_high_priestess.jpg' },
    { name: 'The Lovers', img: 'cards/the_lovers.jpg' },
    { name: 'The Moon', img: 'cards/the_moon.jpg' },
    { name: 'The Star', img: 'cards/the_star.jpg' },
    { name: 'The Sun', img: 'cards/the_sun.jpg' },
    { name: 'The Tower', img: 'cards/the_tower.jpg' },
    { name: 'Wheel of Fortune', img: 'cards/the_wheel_of_fortune.jpg' },
    { name: 'The World', img: 'cards/the_world.jpg' },
    { name: 'Three of Cups', img: 'cards/three_of_cups.jpg' },
    { name: 'Three of Pentacles', img: 'cards/three_of_pentacles.jpg' },
    { name: 'Three of Swords', img: 'cards/three_of_swords.jpg' },
    { name: 'Three of Wands', img: 'cards/three_of_wands.jpg' },
    { name: 'Two of Cups', img: 'cards/two_of_cups.jpg' },
    { name: 'Two of Pentacles', img: 'cards/two_of_pentacles.jpg' },
    { name: 'Two of Swords', img: 'cards/two_of_swords.jpg' },
    { name: 'Two of Wands', img: 'cards/two_of_wands.jpg' }
  ];

  // Elements from the DOM
  const deckEl = document.getElementById('deck');
  const actionBtn = document.getElementById('action-button');
  const tableArea = document.getElementById('table-area');

  // Game state
  let deck = [];
  let drawnCards = [];
  let state = 'initial'; // 'initial' | 'shuffled' | 'cut'
  let highestZ = 10; // Used to ensure dragged cards appear above others

  /**
   * Initialize or reset the game to its starting state.
   */
  function initGame() {
    // Create a fresh copy of the deck data
    deck = cardFaces.slice();
    drawnCards = [];
    state = 'initial';
    // Reset UI
    actionBtn.textContent = 'Shuffle';
    deckEl.style.display = 'block';
    deckEl.classList.remove('shuffling', 'cutting');
    // Remove any cards currently on the table
    const existingCards = tableArea.querySelectorAll('.card');
    existingCards.forEach(card => card.remove());
  }

  /**
   * Perform a Fisher-Yates shuffle on the deck array. Also triggers a visual shuffle animation.
   */
  function shuffleDeck() {
    // Visual cue: add a class that triggers CSS animation
    deckEl.classList.add('shuffling');
    // Actually shuffle the deck data
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    // Remove animation class after the animation completes
    setTimeout(() => {
      deckEl.classList.remove('shuffling');
    }, 800);
  }

  /**
   * Cut the deck at a random point and reorder it accordingly. Also triggers a visual cut animation.
   */
  function cutDeck() {
    deckEl.classList.add('cutting');
    // Determine the cut point (somewhere near the middle but slightly random)
    const cutPoint = Math.floor(deck.length * (0.3 + Math.random() * 0.4));
    const top = deck.slice(0, cutPoint);
    const bottom = deck.slice(cutPoint);
    deck = bottom.concat(top);
    // After animation, remove class
    setTimeout(() => {
      deckEl.classList.remove('cutting');
    }, 600);
  }

  /**
   * Draw a card from the top of the deck and render it on the table at the deck's position.
   */
  function drawCard() {
    if (state !== 'cut' || deck.length === 0) {
      return;
    }
    const card = deck.pop();
    if (!card) return;
    // Create a new card element
    const cardEl = document.createElement('div');
    cardEl.classList.add('card');
    cardEl.style.backgroundImage = `url(${card.img})`;
    // Randomly decide if the card is reversed
    if (Math.random() < 0.5) {
      cardEl.classList.add('reversed');
    }
    // Calculate initial position for the card. Since the deck sits outside the table area,
    // align the card vertically with the deck but place it a bit inside the table horizontally.
    const deckRect = deckEl.getBoundingClientRect();
    const tableRect = tableArea.getBoundingClientRect();
    const initialLeft = 20; // a small offset from the left edge of the table
    const initialTop = deckRect.top - tableRect.top;
    cardEl.style.left = `${initialLeft}px`;
    cardEl.style.top = `${initialTop}px`;
    // Ensure the card appears above fog/spotlight
    highestZ++;
    cardEl.style.zIndex = highestZ;
    // Append to table
    tableArea.appendChild(cardEl);
    // Slight offset to avoid stacking cards exactly on top of each other
    const offset = drawnCards.length * 2;
    cardEl.style.left = `${initialLeft + offset}px`;
    cardEl.style.top = `${initialTop + offset}px`;
    // Register for drag events
    makeDraggable(cardEl);
    drawnCards.push(card);
  }

  /**
   * Make a DOM element draggable within the boundaries of the table area.
   * @param {HTMLElement} el 
   */
  function makeDraggable(el) {
    let offsetX = 0;
    let offsetY = 0;
    let dragging = false;
    function onPointerDown(e) {
      dragging = true;
      highestZ++;
      el.style.zIndex = highestZ;
      const startX = (e.touches ? e.touches[0].clientX : e.clientX);
      const startY = (e.touches ? e.touches[0].clientY : e.clientY);
      const rect = el.getBoundingClientRect();
      offsetX = startX - rect.left;
      offsetY = startY - rect.top;
      document.addEventListener('mousemove', onPointerMove);
      document.addEventListener('mouseup', onPointerUp);
      document.addEventListener('touchmove', onPointerMove, { passive: false });
      document.addEventListener('touchend', onPointerUp);
    }
    function onPointerMove(e) {
      if (!dragging) return;
      e.preventDefault();
      const moveX = (e.touches ? e.touches[0].clientX : e.clientX);
      const moveY = (e.touches ? e.touches[0].clientY : e.clientY);
      const tableRect = tableArea.getBoundingClientRect();
      let newLeft = moveX - tableRect.left - offsetX;
      let newTop = moveY - tableRect.top - offsetY;
      // Constrain within table area boundaries
      const maxLeft = tableRect.width - el.offsetWidth;
      const maxTop = tableRect.height - el.offsetHeight;
      newLeft = Math.max(0, Math.min(maxLeft, newLeft));
      newTop = Math.max(0, Math.min(maxTop, newTop));
      el.style.left = `${newLeft}px`;
      el.style.top = `${newTop}px`;
    }
    function onPointerUp() {
      dragging = false;
      document.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseup', onPointerUp);
      document.removeEventListener('touchmove', onPointerMove);
      document.removeEventListener('touchend', onPointerUp);
    }
    el.addEventListener('mousedown', onPointerDown);
    el.addEventListener('touchstart', onPointerDown, { passive: false });
  }

  /**
   * Respond to button clicks based on the current state.
   */
  function handleAction() {
    if (state === 'initial') {
      shuffleDeck();
      state = 'shuffled';
      actionBtn.textContent = 'Cut the deck';
    } else if (state === 'shuffled') {
      cutDeck();
      state = 'cut';
      actionBtn.textContent = 'Restart';
    } else if (state === 'cut') {
      // Restart the game
      initGame();
    }
  }

  // Set up event listeners
  actionBtn.addEventListener('click', handleAction);
  deckEl.addEventListener('click', drawCard);

  // Initialize on load
  initGame();
})();