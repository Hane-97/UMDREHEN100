const style = document.createElement('style');
style.innerHTML = `
* { box-sizing: border-box; }
body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background: #073b1a; color: #fff; margin: 0; padding: 12px; font-size: 16px; -webkit-user-select: none; user-select: none; }

.setup-screen { max-width: 420px; margin: 30px auto; background: #0f2316; padding: 25px; border-radius: 16px; border: 2px solid #d4af37; box-shadow: 0 8px 25px rgba(0,0,0,0.5); }
.setup-screen h2 { margin-top: 0; text-align: center; color: #d4af37; font-size: 24px; text-shadow: 0 2px 4px rgba(0,0,0,0.5); }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 6px; font-weight: bold; color: #f0e6d2; }
.form-group select, .form-group input { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #d4af37; background: #072010; color: #fff; font-size: 16px; }

.game-screen { display: none; }

.header { background: rgba(10, 35, 18, 0.9); padding: 12px; border-radius: 14px; border: 2px solid #c5a028; box-shadow: 0 4px 15px rgba(0,0,0,0.4); margin-bottom: 10px; }
.turn-title { font-size: 20px; font-weight: bold; color: #d4af37; margin-bottom: 8px; text-align: center; text-shadow: 0 1px 3px rgba(0,0,0,0.5); }
.nav-text { text-align: center; background: #12301c; padding: 10px; border-radius: 8px; font-weight: bold; font-size: 18px; margin-bottom: 10px; border: 2px solid #d4af37; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,0.5); }

.status-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-bottom: 2px; }
.player-status { background: #0c2b16; padding: 10px; border-radius: 10px; text-align: center; font-size: 15px; border: 2px solid #1a4a29; transition: all 0.2s; line-height: 1.4; color: #e0d0b0; }
.player-status.active { background: #d4af37; color: #000; border-color: #fff; font-weight: bold; box-shadow: 0 0 15px #d4af37; transform: scale(1.03); }
.player-status.passed { opacity: 0.4; background: #05140b; border-color: #0c2314; }

.controls { display: flex; gap: 10px; margin: 10px 0; }
button { flex: 1; padding: 14px; font-size: 18px; font-weight: bold; border: none; border-radius: 10px; color: white; cursor: pointer; box-shadow: 0 4px 8px rgba(0,0,0,0.3); text-shadow: 0 1px 2px rgba(0,0,0,0.3); }
button:active { transform: scale(0.98); }
button.start-btn { background: #1b7339; border: 1px solid #2ea44f; }
button.pass-btn { background: #9c1c1c; border: 1px solid #cb2431; }
button.pass-btn:disabled { background: #333; color: #777; border: none; cursor: not-allowed; box-shadow: none; }

button.rematch-btn { display: none; background: linear-gradient(135deg, #d4af37, #aa7c11); border: 2px solid #fff; color: #05140b; box-shadow: 0 0 15px rgba(212, 175, 55, 0.6); }
button.rematch-btn:active { background: #aa7c11; }

.board-container { width: 100%; overflow-x: auto; padding-bottom: 5px; margin: 0 auto; }
.board { display: grid; grid-template-columns: repeat(20, 1fr); gap: 5px; background: #041a0b; padding: 12px; border-radius: 12px; min-width: 900px; border: 2px solid #c5a028; box-shadow: 0 6px 20px rgba(0,0,0,0.5); }

.card { aspect-ratio: 1; background: #801313; color: #ffcccc; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 18px; cursor: pointer; border: 1px solid #a32424; box-shadow: inset 0 -3px 0 rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3); transition: background 0.1s; }
.card.open { background: #fbf8eb; color: #111; border: 1px solid #dcd7bd; box-shadow: inset 0 2px 4px rgba(0,0,0,0.1); font-size: 24px; font-weight: 900; }
.card.cashback { background: #1b7339 !important; color: #fff !important; border-color: #2ea44f !important; }
/* 地雷カード（赤色）のスタイルを追加 */
.card.mine { background: #9c1c1c !important; color: #fff !important; border-color: #cb2431 !important; }
.card.taken { opacity: 0.35; cursor: default; pointer-events: none; }

.card.sudden-open { background: #ffea9f !important; border: 2px solid #d4af37 !important; color: #4a0d0d !important; box-shadow: 0 0 15px #d4af37 !important; }

.bottom-area { display: flex; margin-top: 10px; width: 100%; justify-content: center; }

.huge-score-space { width: 100%; max-width: 500px; padding: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 14px; background: #0a1f11; font-weight: bold; transition: all 0.2s; border: 3px solid #333; text-align: center; box-shadow: 0 6px 15px rgba(0,0,0,0.4); }
.huge-score-label { font-size: 16px; opacity: 0.9; letter-spacing: 2px; margin-bottom: 2px; color: #f0e6d2; text-transform: uppercase; }
.huge-score-value { font-size: 80px; font-weight: 900; line-height: 1; text-shadow: 0 2px 6px rgba(0,0,0,0.4); }

.huge-score-space.win { background: #0a3d16 !important; border-color: #34c759 !important; color: #4eff82 !important; box-shadow: 0 0 20px rgba(52, 199, 89, 0.4); }
.huge-score-space.lose { background: #4a0d0d !important; border-color: #ff3b30 !important; color: #ff5e5e !important; box-shadow: 0 0 20px rgba(255, 59, 48, 0.4); }
`;
document.head.appendChild(style);
document.title = "UMDREHEN 100";
document.body.innerHTML = `
<div class="setup-screen" id="setup-screen">
  <h2>UMDREHEN 100</h2>
  <div class="form-group">
    <label for="player-count">プレイヤー人数 (2～8人):</label>
    <select id="player-count">
      <option value="2">2人</option>
      <option value="3">3人</option>
      <option value="4" selected>4人</option>
      <option value="5">5人</option>
      <option value="6">6人</option>
      <option value="7">7人</option>
      <option value="8">8人</option>
    </select>
  </div>
  <label>プレイヤー名を入力してください：</label>
  <div class="name-inputs" id="name-inputs"></div>
  <!-- 地雷設定のチェックボックスを追加 -->
  <div class="form-group" style="margin-top: 15px; display: flex; align-items: center; gap: 10px;">
    <input type="checkbox" id="mine-setting" style="width: auto; cursor: pointer;">
    <label for="mine-setting" style="margin-bottom: 0; cursor: pointer;">地雷カードモードを有効にする</label>
  </div>
  <div class="form-group" style="margin-top: 15px;">
    <button class="start-btn" id="start-game-btn">ゲーム開始</button>
  </div>
</div>
<div class="game-screen" id="game-screen">
  <div class="header">
    <div class="turn-title" id="turn-info">ターン 1 / 5</div>
    <div class="nav-text" id="info-text">準備中...</div>
    <div class="status-grid" id="status-area"></div>
  </div>
  <div class="controls">
    <button class="pass-btn" id="pass-btn">パス</button>
    <!-- ➔【新規】ここに「もう一戦」ボタンを設置（最初は非表示）-->
    <button class="rematch-btn" id="rematch-btn">再戦</button>
  </div>
  <div class="board-container">
    <div class="board" id="board"></div>
  </div>
  <div class="bottom-area">
    <div class="huge-score-space lose" id="huge-score-board">
      <div class="huge-score-label" id="huge-score-player">現在の合計</div>
      <div class="huge-score-value" id="huge-sum-value">0</div>
    </div>
  </div>
</div>
`;

window.numPlayers = 4;
window.players = [];
window.cards = [];
window.currentTurn = 1;
window.accumulatedCashBack = 0;
window.cashBackCards = [];
window.turnOrder = [];
window.currentOrderIndex = 0;
window.isSuddenDeath = false;
window.suddenPlayers = [];
window.suddenCurrentIndex = 0;
window.suddenResults = [];
window.useMine = false; // 地雷フラグを初期化
window.generateNameInputs = function() {
  const count = parseInt(document.getElementById('player-count').value);
  const container = document.getElementById('name-inputs');
  container.innerHTML = "";
  for (let i = 1; i <= count; i++) {
    container.innerHTML += `
    <div class="form-group">
      <input type="text" id="p-name-${i}" value="プレイヤー ${i}" placeholder="プレイヤー ${i} の名前">
    </div>
    `;
  }
};

window.startGame = function() {
  // 開始時にチェックボックスの状態を取得
  window.useMine = document.getElementById('mine-setting').checked;
  window.numPlayers = parseInt(document.getElementById('player-count').value);
  window.players = [];
  for (let i = 1; i <= window.numPlayers; i++) {
    let nameInput = document.getElementById(`p-name-${i}`).value.trim();
    window.players.push({ id: i, name: nameInput || `プレイヤー ${i}`, pt: 10, score: 0, turnSum: 0, isPassed: false, turnPtUsed: 0 });
  }
  window.initBoardOnly();
  document.getElementById('setup-screen').style.display = 'none';
  document.getElementById('game-screen').style.display = 'block';
  window.startTurn();
};

window.initBoardOnly = function() {
  // 1～100の山札を綺麗に用意する
  let numberPool = Array.from({length: 100}, (_, i) => i + 1);

  // 【修正版】完全に均等な確率で全体を混ぜ合わせるシャッフル
  for (let i = numberPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numberPool[i], numberPool[j]] = [numberPool[j], numberPool[i]];
  }

  const board = document.getElementById('board');
  board.innerHTML = "";
  window.cards = [];
  for (let i = 0; i < 100; i++) {
    let actualValue = numberPool[i];
    window.cards.push({ value: actualValue, isOpen: false, isCashBack: false });
    let cardDiv = document.createElement('div');
    cardDiv.className = 'card';
    cardDiv.id = `card-${actualValue}`;
    cardDiv.innerText = "?";
    cardDiv.onclick = (function(num) { return function() { window.handleCardClick(num); }; })(actualValue);
    board.appendChild(cardDiv);
  }
  document.getElementById('pass-btn').style.display = 'block';
  document.getElementById('rematch-btn').style.display = 'none';
  window.isSuddenDeath = false;
  window.currentTurn = 1;
};
window.startTurn = function() {
  if (window.currentTurn > 5) {
    window.checkFinalWinner();
    return;
  }
  document.getElementById('turn-info').innerText = `ターン ${window.currentTurn} / 5`;

  window.cards.forEach(c => {
    c.isCashBack = false;
  });

  window.accumulatedCashBack = Math.min(5, window.accumulatedCashBack + 1);
  window.cashBackCards = [];
  let availableCards = window.cards.filter(c => !c.isOpen);

  for (let i = 0; i < window.accumulatedCashBack; i++) {
    if (availableCards.length === 0) break;
    let idx = Math.floor(Math.random() * availableCards.length);
    let pickedCard = availableCards.splice(idx, 1)[0];
    pickedCard.isCashBack = true;
    window.cashBackCards.push(pickedCard);
  }

  window.players.forEach(p => {
    p.turnSum = 0;
    p.isPassed = false;
    p.turnPtUsed = 0;
  });

  window.turnOrder = [];
  let startIdx = Math.floor(Math.random() * window.numPlayers);
  for (let i = 0; i < window.numPlayers; i++) {
    window.turnOrder.push(window.players[(startIdx + i) % window.numPlayers]);
  }
  window.currentOrderIndex = 0;
  window.updateUI();
  window.processNextTurn();
};

window.processNextTurn = function() {
  if (window.isSuddenDeath) return;
  if (window.turnOrder.every(p => p.isPassed || p.pt <= 0) || window.cards.filter(c => !c.isOpen).length === 0) {
    window.endTurn();
    return;
  }
  let activePlayer = window.turnOrder[window.currentOrderIndex];
  if (activePlayer.isPassed || activePlayer.pt <= 0) {
    window.nextPlayer();
    return;
  }
  window.updateUI();
  document.getElementById('pass-btn').disabled = false;
  document.getElementById('info-text').innerText = `【${activePlayer.name}】の手番です。カードを選ぶかパスしてください。`;
};

window.nextPlayer = function() {
  window.currentOrderIndex = (window.currentOrderIndex + 1) % window.numPlayers;
  window.processNextTurn();
};

window.handleCardClick = function(cardNumber) {
  let card = window.cards.find(c => c.value === cardNumber);
  if (!card || card.isOpen) return;

  if (window.isSuddenDeath) {
    let p = window.suddenPlayers[window.suddenCurrentIndex];
    card.isOpen = true;

    let cardDiv = document.getElementById(`card-${card.value}`);
    cardDiv.className = 'card open sudden-open';
    cardDiv.innerText = card.value;

    window.suddenResults.push({ player: p, val: card.value });

    window.suddenCurrentIndex++;
    window.processSuddenDeathTurn();
    return;
  }

  let activePlayer = window.turnOrder[window.currentOrderIndex];
  if (!activePlayer || activePlayer.isPassed || activePlayer.pt <= 0) return;
  activePlayer.pt -= 1;
  card.isOpen = true;

  // 🌟【修正】還元カード（キャッシュバック）ではない場合のみ、めくった枚数（消費）としてカウントする
  if (!card.isCashBack) {
    activePlayer.turnPtUsed = (activePlayer.turnPtUsed || 0) + 1;
  }

  // 地雷の判定
  let isMineTriggered = false;

  // 🌟【修正】地雷モード有効、かつ「実質」4枚目以降の通常カードの場合に地雷判定を行う
  if (window.useMine && !card.isCashBack && (activePlayer.turnPtUsed || 0) >= 4) {
    if (Math.random() < 0.20) {
      isMineTriggered = true;
    }
  }

  let cardDiv = document.getElementById(`card-${card.value}`);
  cardDiv.className = 'card open';
  cardDiv.innerText = card.value;

  if (isMineTriggered) {
    // 地雷の場合：2倍マイナスし、赤色にする
    activePlayer.turnSum -= (card.value * 2);
    cardDiv.classList.add('mine');
  } else {
    // 通常・還元の場合：今までの処理
    activePlayer.turnSum += card.value;
    if (card.isCashBack) {
      activePlayer.pt += 1;
      cardDiv.classList.add('cashback');
      card.isCashBack = false;
      window.accumulatedCashBack--;
    }
  }

  window.updateUI();
  window.processNextTurn();
}; // 👈 ここに }; を書き足して handleCardClick 関数を閉じます
window.userPass = function() {
  if (window.isSuddenDeath) return;

  let activePlayer = window.turnOrder[window.currentOrderIndex];
  if (!activePlayer) return;
  activePlayer.isPassed = true;
  window.nextPlayer();
};

window.endTurn = function() {
  let maxSum = Math.max(...window.players.map(p => p.turnSum));
  window.players.forEach(p => {
    const isMaxWinner = (maxSum > 0 && p.turnSum === maxSum);
    const isMultipleOf100 = (p.turnSum > 0 && p.turnSum % 100 === 0);

    if (isMaxWinner || isMultipleOf100) {
      p.score += 1;
    }
  });
  window.accumulatedCashBack = window.cards.filter(c => c.isCashBack && !c.isOpen).length;

  window.cards.forEach(c => {
    if (c.isOpen) {
      let cardDiv = document.getElementById(`card-${c.value}`);
      if (cardDiv) cardDiv.classList.add('taken');
    }
  });

  window.currentTurn++;
  document.getElementById('pass-btn').disabled = true;
  setTimeout(window.startTurn, 2000);
};

window.checkFinalWinner = function() {
  document.getElementById('pass-btn').style.display = 'none';
  document.getElementById('info-text').innerText = "ゲーム終了！最終集計中...";
  let maxScore = Math.max(...window.players.map(p => p.score));
  let finalWinners = window.players.filter(p => p.score === maxScore);

  if (finalWinners.length === 1) {
    let winner = finalWinners[0];
    document.getElementById('info-text').innerText = `🏆 最終勝者: ${winner.name} !!`;
    document.getElementById('huge-score-player').innerText = "🏆 WINNER 🏆";
    document.getElementById('huge-sum-value').innerText = `${maxScore}勝`;
    document.getElementById('huge-score-board').className = 'huge-score-space win';

    const area = document.getElementById('status-area');
    area.innerHTML = "";
    window.players.forEach(p => {
      let div = document.createElement('div');
      const isWinner = (p.id === winner.id);
      div.className = `player-status ${isWinner ? 'active' : 'passed'}`;
      div.innerHTML = `
      <strong>${p.name}</strong><br>
      pt:${p.pt} | 🏆:${p.score}<br> 今期:${p.turnSum}${isWinner ? ' (WIN)' : ''}
      `;
      area.appendChild(div);
    });
    window.showRematchButton();
  } else {
    window.isSuddenDeath = true;
    window.suddenPlayers = finalWinners;
    window.suddenCurrentIndex = 0;
    window.suddenResults = [];

    window.cards.forEach(c => {
      let cardDiv = document.getElementById(`card-${c.value}`);
      if (cardDiv && !c.isOpen) cardDiv.classList.remove('taken');
    });

    window.processSuddenDeathTurn();
  }
};
//created by Hadano Sougo
window.processSuddenDeathTurn = function() {
  if (window.suddenCurrentIndex < window.suddenPlayers.length) {
    let p = window.suddenPlayers[window.suddenCurrentIndex];
    document.getElementById('turn-info').innerText = `サドンデス`;
    document.getElementById('info-text').innerText = `【${p.name}】の手番！残った伏せカードから1枚だけ選んでめくってください！`;

    document.getElementById('huge-score-player').innerText = `${p.name} の一撃`;
    document.getElementById('huge-sum-value').innerText = "?";
    document.getElementById('huge-score-board').className = 'huge-score-space lose';

    window.updateUIWithSuddenActive(p.id);
  } else {
    window.endSuddenDeath();
  }
};

window.updateUIWithSuddenActive = function(activeId) {
  const area = document.getElementById('status-area');
  area.innerHTML = "";
  window.players.forEach(p => {
    let div = document.createElement('div');
    let isTarget = window.suddenPlayers.some(sp => sp.id === p.id);
    let isActive = (p.id === activeId);
    div.className = `player-status ${isActive ? 'active' : ''}`;
    if (!isTarget) div.className += ' passed';
    div.innerHTML = `
    <strong>${p.name}</strong><br>
    最終成績: ${p.score}勝<br>
    状態: ${isTarget ? (isActive ? '▶一撃入力' : '待機中') : '敗北'}
    `;
    area.appendChild(div);
  });
};

window.endSuddenDeath = function() {
  let maxVal = Math.max(...window.suddenResults.map(r => r.val));
  let ultimateWinners = window.suddenResults.filter(r => r.val === maxVal);
  if (ultimateWinners.length === 1) {
    let winnerName = ultimateWinners[0].player.name;
    document.getElementById('info-text').innerText = `🏆 サドンデス終了！最終勝者は 【${winnerName}】 !!`;
    document.getElementById('huge-score-player').innerText = "🏆 FINAL WINNER";
    document.getElementById('huge-sum-value').innerText = `${maxVal}`;
    document.getElementById('huge-score-board').className = 'huge-score-space win';
  } else {
    let winnerNames = ultimateWinners.map(r => r.player.name).join(', ');
    document.getElementById('info-text').innerText = `🏆 驚異の同点！合同優勝: 【${winnerNames}】です！`;
    document.getElementById('huge-score-player').innerText = "DRAW WINNERS";
    document.getElementById('huge-sum-value').innerText = `${maxVal}`;
    document.getElementById('huge-score-board').className = 'huge-score-space win';
  }
  const area = document.getElementById('status-area');
  area.innerHTML = "";
  window.players.forEach(p => {
    let div = document.createElement('div');
    const isWinner = ultimateWinners.some(uw => uw.player.id === p.id);
    div.className = `player-status ${isWinner ? 'active' : 'passed'}`;
    div.innerHTML = `<strong>${p.name}</strong><br> 最終成績: ${p.score}勝<br> 状態: ${isWinner ? '▶ 🏆 WINNER' : '敗北'}`;
    area.appendChild(div);
  });
  window.showRematchButton();
};

window.showRematchButton = function() {
  document.getElementById('pass-btn').style.display = 'none';
  const rematchBtn = document.getElementById('rematch-btn');
  rematchBtn.style.display = 'block';
};

window.triggerRematch = function() {
  window.players.forEach(p => {
    p.pt = 10;
    p.score = 0;
    p.turnSum = 0;
    p.isPassed = false;
    p.turnPtUsed = 0;
  });
  window.accumulatedCashBack = 0;
  window.initBoardOnly();
  window.startTurn();
};

window.updateUI = function() {
  if (window.isSuddenDeath) return;
  const area = document.getElementById('status-area');
  area.innerHTML = "";
  let activePlayer = window.turnOrder[window.currentOrderIndex];

  window.players.forEach(p => {
    let div = document.createElement('div');
    let isCurrent = (activePlayer && activePlayer.id === p.id && !p.isPassed && p.pt > 0);
    div.className = `player-status ${isCurrent ? 'active' : ''} ${p.isPassed ? 'passed' : ''}`;
    div.innerHTML = `
    <strong>${p.name}</strong><br>
    pt:${p.pt} | 🏆:${p.score}<br>
    今期:${p.turnSum}${p.isPassed ? ' (Pass)' : ''}
    `;
    area.appendChild(div);
  });

  if (activePlayer && window.currentTurn <= 5) {
    const activeSum = activePlayer.turnSum;
    document.getElementById('huge-score-player').innerText = `${activePlayer.name} の今期合計`;
    document.getElementById('huge-sum-value').innerText = activeSum;

    let otherScores = window.players
      .filter(p => p.id !== activePlayer.id)
      .map(p => p.turnSum);
    let maxOtherScore = Math.max(...otherScores);

    const hudBoard = document.getElementById('huge-score-board');

    if (activeSum > maxOtherScore && activeSum > 0) {
      hudBoard.className = 'huge-score-space win';
    } else {
      hudBoard.className = 'huge-score-space lose';
    }
  }
};

document.getElementById('player-count').addEventListener('change', window.generateNameInputs);
document.getElementById('start-game-btn').addEventListener('click', window.startGame);
document.getElementById('pass-btn').addEventListener('click', window.userPass);
document.getElementById('rematch-btn').addEventListener('click', window.triggerRematch);

window.generateNameInputs();
completion();
