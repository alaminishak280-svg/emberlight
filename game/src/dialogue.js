// EMBERLIGHT — the dialogue box: one line at a time from Tomas, the ghost who
// remembers. A line stays on screen until the player clicks or presses Space,
// and the box never swallows the click that dismisses it. The queue lets a
// story beat land as two lines in a row.

export function createDialogue() {
  return { lines: [], current: null, visible: false };
}

// Show a line (or several, one after another). Replaces whatever is showing.
export function say(dialogue, text) {
  dialogue.lines = Array.isArray(text) ? [...text] : [text];
  dialogue.current = dialogue.lines.shift() ?? null;
  dialogue.visible = dialogue.current !== null;
}

// Move to the next queued line. Returns true when a line is still showing.
export function advanceDialogue(dialogue) {
  if (!dialogue.visible) return false;
  dialogue.current = dialogue.lines.shift() ?? null;
  dialogue.visible = dialogue.current !== null;
  return dialogue.visible;
}

export function hideDialogue(dialogue) {
  dialogue.lines = [];
  dialogue.current = null;
  dialogue.visible = false;
}

// The dialogue panel: a painted parchment strip across the lower middle of the
// scene, with the speaker's name and the line in large, readable type.
export function drawDialogue(ctx, dialogue) {
  if (!dialogue.visible || !dialogue.current) return;
  const text = dialogue.current;
  // Top-left, under the HUD: the scene's hotspots and Mira stay uncovered.
  const boxX = 24;
  const boxY = 52;
  const boxW = 780;
  const boxH = 96;
  ctx.save();
  ctx.fillStyle = 'rgba(24,18,36,0.92)';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 12);
  ctx.fill();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker tag.
  ctx.fillStyle = '#f2c14e';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('OLD TOMAS — THE GHOST KEEPER', boxX + 22, boxY + 26);
  // The line, wrapped to fit the box.
  ctx.fillStyle = '#f7ecd2';
  ctx.font = '19px Georgia, serif';
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > boxW - 44 && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  lines.slice(0, 2).forEach((l, i) => {
    ctx.fillText(l, boxX + 22, boxY + 56 + i * 24);
  });
  // The nudge that says: click or press Space to go on.
  ctx.fillStyle = '#b8a98a';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click or Space to continue', boxX + boxW - 18, boxY + boxH - 12);
  ctx.restore();
}
