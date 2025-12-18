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

  // Reading mode flag to prevent manual draws during automated spreads
  let readingInProgress = false;

  // Reading buttons
  const readingButtons = document.getElementById('reading-buttons');
  const learnBtn = document.getElementById('learn-button');
  const manualBtn = document.getElementById('manual-button');
  const threeBtn = document.getElementById('three-card-button');
  const fiveBtn = document.getElementById('five-card-button');
  const celticBtn = document.getElementById('celtic-cross-button');

  // Modal elements for displaying information about spreads
  const infoModal = document.getElementById('info-modal');
  const infoModalContent = document.getElementById('info-modal-content');
  const modalImage = document.getElementById('modal-image');
  const modalText = document.getElementById('modal-text');
  const modalCloseBtn = document.getElementById('modal-close-button');

  // Game state
  let deck = [];
  let drawnCards = [];
  let state = 'initial'; // 'initial' | 'shuffled' | 'cut'
  let highestZ = 10; // Used to ensure dragged cards appear above others
  let currentSpread = null; // Tracks which spread is active for Learn More button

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
    // Hide reading buttons and reset reading state
    if (readingButtons) {
      readingButtons.style.display = 'none';
    }
    if (learnBtn) {
      learnBtn.style.display = 'none';
    }
    // Hide information modal if visible
    if (infoModal) {
      infoModal.style.display = 'none';
    }
    readingInProgress = false;
    currentSpread = null;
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
  function drawCard(override = false) {
    // Prevent manual draws during automated readings unless override is true
    if (!override && (state !== 'cut' || deck.length === 0 || readingInProgress)) {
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
   * Show reading selection buttons after the deck has been cut.
   */
  function showReadingButtons() {
    if (readingButtons) {
      readingButtons.style.display = 'flex';
    }
  }

  /**
   * Perform a three-card spread. Draws three cards sequentially and positions them
   * in a horizontal line representing past, present, and future.
   */
  function performThreeCardSpread() {
    if (state !== 'cut') return;
    readingInProgress = true;
    // Compute positions based on table size and card size
    const tableRect = tableArea.getBoundingClientRect();
    const cardW = deckEl.offsetWidth;
    const cardH = deckEl.offsetHeight;
    const gap = 20;
    const totalWidth = cardW * 3 + gap * 2;
    const startX = (tableRect.width - totalWidth) / 2;
    const y = (tableRect.height - cardH) / 2;
    const positions = [
      { x: startX, y: y },
      { x: startX + cardW + gap, y: y },
      { x: startX + 2 * (cardW + gap), y: y }
    ];
    let idx = 0;
    function drawNext() {
      if (idx >= positions.length) {
        readingInProgress = false;
        return;
      }
      drawCard(true);
      // get last appended card element
      const cardsOnTable = tableArea.querySelectorAll('.card');
      const cardEl = cardsOnTable[cardsOnTable.length - 1];
      const pos = positions[idx];
      // Add smooth animation for spread placement
      cardEl.style.transition = 'left 0.7s ease, top 0.7s ease';
      cardEl.style.left = `${pos.x}px`;
      cardEl.style.top = `${pos.y}px`;
      idx++;
      setTimeout(drawNext, 800);
    }
    drawNext();
  }

  /**
   * Perform a five-card spread. Draws five cards and places them in a cross-like pattern.
   */
  function performFiveCardSpread() {
    if (state !== 'cut') return;
    readingInProgress = true;
    const tableRect = tableArea.getBoundingClientRect();
    const cardW = deckEl.offsetWidth;
    const cardH = deckEl.offsetHeight;
    // Dynamically scale offsets to ensure the spread fits within the table dimensions.
    // Horizontal spacing: half of the remaining width after accounting for card width on both ends.
    // Determine horizontal spacing. Ensure the cross fits within the table area by
    // limiting the offset to half of the remaining width after the central card.
    const maxOffsetX = (tableRect.width - cardW) / 2;
    const offsetX = Math.min(cardW * 1.1, maxOffsetX);
    // Vertical spacing: ensure the spread fits vertically by using the smaller
    // of the default offset (80% of the card height) or half of the free height.
    const maxOffsetY = (tableRect.height - cardH) / 2;
    const offsetY = Math.min(cardH * 0.8, maxOffsetY);
    const centerX = tableRect.width / 2;
    const centerY = tableRect.height / 2;
    const positions = [
      // Top
      { x: centerX - cardW / 2, y: centerY - offsetY - cardH / 2 },
      // Right
      { x: centerX + offsetX - cardW / 2, y: centerY - cardH / 2 },
      // Bottom
      { x: centerX - cardW / 2, y: centerY + offsetY - cardH / 2 },
      // Left
      { x: centerX - offsetX - cardW / 2, y: centerY - cardH / 2 },
      // Center
      { x: centerX - cardW / 2, y: centerY - cardH / 2 }
    ];
    let idx = 0;
    function drawNext() {
      if (idx >= positions.length) {
        readingInProgress = false;
        return;
      }
      drawCard(true);
      const cardsOnTable = tableArea.querySelectorAll('.card');
      const cardEl = cardsOnTable[cardsOnTable.length - 1];
      const pos = positions[idx];
      // Animate movement to its position
      cardEl.style.transition = 'left 0.7s ease, top 0.7s ease';
      cardEl.style.left = `${pos.x}px`;
      cardEl.style.top = `${pos.y}px`;
      idx++;
      setTimeout(drawNext, 800);
    }
    drawNext();
  }

  /**
   * Perform the classic Celtic Cross spread with ten cards placed in a cross and staff pattern.
   */
  function performCelticCrossSpread() {
    if (state !== 'cut') return;
    readingInProgress = true;
    const tableRect = tableArea.getBoundingClientRect();
    const cardW = deckEl.offsetWidth;
    const cardH = deckEl.offsetHeight;
    // Determine horizontal spacing: leave room for the staff (one card width plus a 20px gap) and two cross offsets.
    const maxCrossOffsetX = (tableRect.width - (2 * cardW) - cardW - 20) / 2;
    // Default horizontal spacing between the center and left/right cross cards
    const defaultOffsetX = cardW * 1.1;
    const offsetX = Math.min(defaultOffsetX, maxCrossOffsetX);
    // Compute vertical offsets and staff spacing in proportion to card height
    const defaultCrossOffsetY = cardH * 0.8;
    const defaultStaffSpacing = cardH + 20;
    const staffCount = 4;
    // Total available height in the table for our spread
    const marginY = 20;
    const availableHeight = tableRect.height - 2 * marginY;
    // Determine a scale factor to ensure both cross and staff fit into the available height
    const crossLimit = defaultCrossOffsetY > 0 ? ((availableHeight - cardH) / (2 * defaultCrossOffsetY)) : 1;
    const staffLimit = defaultStaffSpacing > 0 ? ((availableHeight - cardH) / ((staffCount - 1) * defaultStaffSpacing)) : 1;
    const scaleY = Math.min(1, crossLimit, staffLimit);
    const offsetY = defaultCrossOffsetY * scaleY;
    const staffSpacing = defaultStaffSpacing * scaleY;
    // Center of the table
    const centerX = tableRect.width / 2;
    const centerY = tableRect.height / 2;
    // Predefine positions for the 10 cards in the Celtic Cross spread following the traditional order
    const positions = [];
    // Cross positions
    // 1. Situation (center)
    positions.push({ x: centerX - cardW / 2, y: centerY - cardH / 2 });
    // 2. Challenge (crossing) – overlaps the center card and will be rotated
    positions.push({ x: centerX - cardW / 2, y: centerY - cardH / 2 });
    // 3. Focus (above)
    positions.push({ x: centerX - cardW / 2, y: centerY - offsetY - cardH / 2 });
    // 4. Recent Past (below)
    positions.push({ x: centerX - cardW / 2, y: centerY + offsetY - cardH / 2 });
    // 5. Possibilities (left)
    positions.push({ x: centerX - offsetX - cardW / 2, y: centerY - cardH / 2 });
    // 6. Near Future (right)
    positions.push({ x: centerX + offsetX - cardW / 2, y: centerY - cardH / 2 });
    // Staff positions – place cards from bottom (7) to top (10)
    // Compute the top of the bottom-most card of the cross (Recent Past) for reference
    const crossBottomTopY = centerY + offsetY - cardH / 2;
    // Horizontal position of the staff (just to the right of the rightmost cross card with a gap)
    const staffX = centerX + offsetX + cardW + 20;
    // Card 7: Power – positioned below the cross
    positions.push({ x: staffX - cardW / 2, y: crossBottomTopY + staffSpacing });
    // Card 8: Environment – aligned with the bottom of the cross
    positions.push({ x: staffX - cardW / 2, y: crossBottomTopY });
    // Card 9: Hopes – above Environment by one spacing
    positions.push({ x: staffX - cardW / 2, y: crossBottomTopY - staffSpacing });
    // Card 10: Outcome – at the top of the staff
    positions.push({ x: staffX - cardW / 2, y: crossBottomTopY - 2 * staffSpacing });
    let idx = 0;
    function drawNext() {
      if (idx >= positions.length) {
        readingInProgress = false;
        return;
      }
      drawCard(true);
      const cardsOnTable = tableArea.querySelectorAll('.card');
      const cardEl = cardsOnTable[cardsOnTable.length - 1];
      const pos = positions[idx];
      // Animate the card into its position
      cardEl.style.transition = 'left 0.7s ease, top 0.7s ease';
      cardEl.style.left = `${pos.x}px`;
      cardEl.style.top = `${pos.y}px`;
      // Rotate the second card (the crossing card) by 90 degrees for horizontal placement
      if (idx === 1) {
        const currentTransform = cardEl.style.transform || '';
        cardEl.style.transform = `${currentTransform} rotate(90deg)`;
        // Ensure the crossing card appears above the situation card but below later cards
        // by assigning it a high z-index. This prevents other cards in the spread from obscuring it.
        cardEl.style.zIndex = 1000;
      }
      idx++;
      setTimeout(drawNext, 800);
    }
    drawNext();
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
      // Reveal reading options after the deck is cut
      showReadingButtons();
    } else if (state === 'cut') {
      // Restart the game
      initGame();
    }
  }

  // Set up event listeners
  actionBtn.addEventListener('click', handleAction);
  deckEl.addEventListener('click', drawCard);

  // Reading button event handlers
  if (manualBtn) {
    manualBtn.addEventListener('click', () => {
      // Hide buttons and allow manual drawing
      if (readingButtons) {
        readingButtons.style.display = 'none';
      }
      readingInProgress = false;
      // Hide learn more button and reset current spread
      if (learnBtn) {
        learnBtn.style.display = 'none';
      }
      currentSpread = null;
    });
  }
  if (threeBtn) {
    threeBtn.addEventListener('click', () => {
      if (readingButtons) readingButtons.style.display = 'none';
      currentSpread = 'three';
      // Show the learn more button for this spread
      if (learnBtn) {
        learnBtn.style.display = 'block';
      }
      performThreeCardSpread();
    });
  }
  if (fiveBtn) {
    fiveBtn.addEventListener('click', () => {
      if (readingButtons) readingButtons.style.display = 'none';
      currentSpread = 'five';
      if (learnBtn) {
        learnBtn.style.display = 'block';
      }
      performFiveCardSpread();
    });
  }
  if (celticBtn) {
    celticBtn.addEventListener('click', () => {
      if (readingButtons) readingButtons.style.display = 'none';
      currentSpread = 'celtic';
      if (learnBtn) {
        learnBtn.style.display = 'block';
      }
      performCelticCrossSpread();
    });
  }

  // Learn button event handler
  if (learnBtn) {
    learnBtn.addEventListener('click', () => {
      if (!currentSpread) return;
      let message = '';
      if (currentSpread === 'three') {
        message = 'Three Card Spread:\n\n' +
          'Card 1 (Past): Reflects influences from your past that shape the situation.\n' +
          'Card 2 (Present): Represents the current state or your immediate influences.\n' +
          'Card 3 (Future): Suggests the direction events may take or possible outcomes.';
      } else if (currentSpread === 'five') {
        message = 'Five Card Spread:\n\n' +
          'Card 1: The current situation – the core of your question.\n' +
          'Card 2: The response – how you are reacting or what response is needed.\n' +
          'Card 3: What is holding you back – obstacles or hidden influences.\n' +
          'Card 4: What you can do – guidance on actions to take.\n' +
          'Card 5: The outcome if you make that change – the potential result of following the guidance.';
      } else if (currentSpread === 'celtic') {
        // For Celtic Cross, show a modal with an image and descriptive text
        if (infoModal && modalImage && modalText) {
          modalImage.src = 'celtic_cross_info.png';
          modalText.innerText =
            'Celtic Cross Spread:\n\n' +
            '1. Situation: The heart of your question or current state.\n' +
            '2. Challenge: Obstacles or influences crossing your path.\n' +
            '3. Focus: Your conscious thoughts, goals or focus.\n' +
            '4. Recent Past: What has recently influenced the situation.\n' +
            '5. Possibilities: The best that can be achieved or alternate possibilities.\n' +
            '6. Near Future: What is coming into play next.\n' +
            '7. Power: Your personal power or internal resources.\n' +
            '8. Environment: External influences or the environment around you.\n' +
            '9. Hopes: Your hopes and fears surrounding the matter.\n' +
            '10. Outcome: The likely result based on current paths.';
          infoModal.style.display = 'flex';
          return;
        }
      }
      if (message) {
        alert(message);
      }
    });
  }

  // Add click handler to close the modal when the close button is clicked
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      if (infoModal) {
        infoModal.style.display = 'none';
      }
    });
  }

  // Initialize on load
  initGame();
})();