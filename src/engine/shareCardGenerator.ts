import type { Language } from '../i18n/ui';
import type { AchievementTier } from '../types/game';

export interface ShareCardData {
  lang: Language;
  playerName: string;
  personaTitle: string;
  avatarSrc: string;
  endingTitle: string;
  endingSubtitle: string;
  endingBadge: string;
  isVictory: boolean;
  day: number;
  score: number;
  finalNetWorth: number;
  cashAndBank: number;
  debt: number;
  health: number;
  skills: number;
  social: number;
  housingName: string;
  leaderboardRank: number | null;
  totalSurvivors: number;
  bestFriendName: string | null;
  bestFriendAvatarSrc?: string | null;
  topDistrictName: string;
  topDistrictImgSrc?: string | null;
  topActivityName: string | null;
  topActivityImgSrc?: string | null;
  housingImgSrc?: string | null;
  unlockedAchievements?: Array<{
    icon: string;
    title: string;
    tier: AchievementTier;
  }>;
  achievementsCount: number;
  totalAchievements: number;
  gameUrl?: string;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const srcRatio = img.width / img.height;
  const dstRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (srcRatio > dstRatio) {
    sw = img.height * dstRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / dstRatio;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawFittedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  startSize: number,
  minSize: number,
  fontFamily: string,
  weight = 800
) {
  let size = startSize;
  ctx.font = `${weight} ${size}px ${fontFamily}`;
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 2;
    ctx.font = `${weight} ${size}px ${fontFamily}`;
  }
  ctx.fillText(text, x, y, maxWidth);
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 2
): number {
  const hasCjk = /[\u4e00-\u9fff]/.test(text);
  const words = !hasCjk && text.includes(' ') ? text.split(' ') : Array.from(text);
  const sep = !hasCjk && text.includes(' ') ? ' ' : '';
  let line = '';
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line}${sep}${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount += 1;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line.slice(0, Math.max(0, line.length - 1))}…`, x, y);
        return y + lineHeight;
      }
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

export async function generateSummaryCardBlob(data: ShareCardData): Promise<Blob | null> {
  const W = 1080;
  const fontSans = "'Inter', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif";
  const fontMono = "ui-monospace, 'JetBrains Mono', 'Cascadia Mono', monospace";

  // Pre-layout achievement pills so canvas height dynamically fits all unlocked achievements
  const achList = data.unlockedAchievements ?? [];
  const cardX = 56;
  const cardY = 56;
  const cardW = W - 112;
  const hlW = cardW - 88;
  const pillAreaW = hlW - 60;
  const pillH = 42;
  const pillGapX = 12;
  const pillGapY = 12;

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  const pillRows: Array<Array<{ icon: string; title: string; tier: AchievementTier; w: number }>> = [];
  if (mCtx && achList.length > 0) {
    mCtx.font = `700 17px ${fontSans}`;
    let curRow: Array<{ icon: string; title: string; tier: AchievementTier; w: number }> = [];
    let curW = 0;
    for (const a of achList) {
      const label = `${a.icon} ${a.title}`;
      const w = Math.min(pillAreaW, Math.ceil(mCtx.measureText(label).width) + 32);
      if (curRow.length > 0 && curW + pillGapX + w > pillAreaW) {
        pillRows.push(curRow);
        curRow = [{ ...a, w }];
        curW = w;
      } else {
        curRow.push({ ...a, w });
        curW = curRow.length === 1 ? w : curW + pillGapX + w;
      }
    }
    if (curRow.length > 0) pillRows.push(curRow);
  }

  const achSectionH =
    pillRows.length > 0 ? 48 + pillRows.length * pillH + (pillRows.length - 1) * pillGapY + 24 : 0;
  const hlH = 326 + achSectionH;
  const H = Math.max(1220, cardY + 320 + 148 + 28 + hlH + 116 + 56);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // 1. Warm Singapore background canvas
  ctx.fillStyle = '#edeae4';
  ctx.fillRect(0, 0, W, H);

  const g1 = ctx.createRadialGradient(160, 140, 20, 160, 140, 520);
  g1.addColorStop(0, 'rgba(225, 29, 72, 0.12)');
  g1.addColorStop(1, 'rgba(225, 29, 72, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(920, 120, 20, 920, 120, 540);
  g2.addColorStop(0, 'rgba(13, 148, 136, 0.14)');
  g2.addColorStop(1, 'rgba(13, 148, 136, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  // 2. Main Card Panel
  const cardH = H - 112;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fillStyle = '#faf8f4';
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.strokeStyle = '#e5e0d8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 3. Header bar
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.clip();
  const headerGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + 96);
  if (data.isVictory) {
    headerGrad.addColorStop(0, '#0f766e');
    headerGrad.addColorStop(1, '#0d9488');
  } else {
    headerGrad.addColorStop(0, '#0f172a');
    headerGrad.addColorStop(1, '#334155');
  }
  ctx.fillStyle = headerGrad;
  ctx.fillRect(cardX, cardY, cardW, 96);

  // Accent strip below header
  const stripGrad = ctx.createLinearGradient(cardX, 0, cardX + cardW, 0);
  stripGrad.addColorStop(0, '#e11d48');
  stripGrad.addColorStop(0.5, '#f59e0b');
  stripGrad.addColorStop(1, '#0d9488');
  ctx.fillStyle = stripGrad;
  ctx.fillRect(cardX, cardY + 96, cardW, 6);
  ctx.restore();

  // Header text
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 28px ${fontSans}`;
  ctx.fillText(
    data.lang === 'zh'
      ? `新加坡浮生记 · 第 ${data.day} 天生存战绩`
      : `Singapore Survival Diaries · Day ${data.day} Summary`,
    cardX + 40,
    cardY + 58
  );
  ctx.textAlign = 'right';
  ctx.font = `700 26px ${fontMono}`;
  ctx.fillStyle = '#fef08a';
  ctx.fillText(
    `${data.lang === 'zh' ? '总分' : 'SCORE'} ${data.score.toLocaleString()}`,
    cardX + cardW - 40,
    cardY + 58
  );
  ctx.textAlign = 'left';

  // 4. Persona Avatar + Ending Title
  const avatarImg = await loadImage(data.avatarSrc);
  const avatarSize = 116;
  const avatarX = cardX + 44;
  const avatarY = cardY + 136;

  if (avatarImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatarImg, avatarX, avatarY, avatarSize, avatarSize);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  const textStartX = avatarX + avatarSize + 28;
  const titleMaxW = data.isVictory && data.leaderboardRank ? cardW - 380 : cardW - 220;

  ctx.fillStyle = '#0f766e';
  ctx.font = `700 22px ${fontSans}`;
  ctx.fillText(`${data.playerName} · ${data.personaTitle}`, textStartX, avatarY + 26);

  ctx.fillStyle = '#0f172a';
  ctx.font = `800 38px ${fontSans}`;
  const afterTitleY = drawWrappedText(ctx, data.endingTitle, textStartX, avatarY + 74, titleMaxW, 46, 2);

  ctx.fillStyle = '#475569';
  ctx.font = `600 22px ${fontSans}`;
  drawWrappedText(ctx, data.endingSubtitle, textStartX, afterTitleY + 4, titleMaxW, 30, 2);

  // 5. Official Leaderboard Rank Chop Stamp (if victory)
  if (data.isVictory && data.leaderboardRank !== null) {
    const cx = cardX + cardW - 115;
    const cy = avatarY + 64;
    const r = 68;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.12);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle =
      data.leaderboardRank === 1
        ? 'rgba(254, 243, 199, 0.92)'
        : data.leaderboardRank <= 3
        ? 'rgba(255, 228, 230, 0.92)'
        : 'rgba(204, 251, 241, 0.92)';
    ctx.fill();
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle =
      data.leaderboardRank === 1 ? '#d97706' : data.leaderboardRank <= 3 ? '#e11d48' : '#0f766e';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = 'center';
    ctx.fillStyle =
      data.leaderboardRank === 1 ? '#92400e' : data.leaderboardRank <= 3 ? '#9f1239' : '#115e59';
    ctx.font = `900 38px ${fontMono}`;
    ctx.fillText(`#${data.leaderboardRank}`, 0, 10);
    ctx.font = `800 14px ${fontSans}`;
    ctx.fillText(data.lang === 'zh' ? '风云榜认证' : 'VERIFIED', 0, 34);
    ctx.restore();
    ctx.textAlign = 'left';
  }

  // 6. Core Metrics Grid (3 boxes)
  const gridY = cardY + 320;
  const boxGap = 20;
  const boxW = (cardW - 88 - boxGap * 2) / 3;
  const boxH = 148;
  const netStr =
    data.finalNetWorth >= 0
      ? `$${data.finalNetWorth.toLocaleString()}`
      : `-$${Math.abs(data.finalNetWorth).toLocaleString()}`;

  const metrics = [
    {
      label: data.lang === 'zh' ? '最终净资产' : 'FINAL NET WORTH',
      val: netStr,
      sub:
        data.lang === 'zh'
          ? `存款 $${data.cashAndBank.toLocaleString()} · 债 $${data.debt.toLocaleString()}`
          : `Cash $${data.cashAndBank.toLocaleString()} · Debt $${data.debt.toLocaleString()}`,
      valColor: data.finalNetWorth >= 0 ? '#059669' : '#e11d48',
    },
    {
      label: data.lang === 'zh' ? '最终住所与天数' : 'HOUSING & DAYS',
      val: data.lang === 'zh' ? `第 ${data.day}/40 天` : `Day ${data.day}/40`,
      sub: data.housingName,
      valColor: '#0f172a',
    },
    {
      label: data.lang === 'zh' ? '身心与成就' : 'CONDITION & MEDALS',
      val: `${data.lang === 'zh' ? '健康' : 'HP'} ${data.health} · ${data.lang === 'zh' ? '技能' : 'SK'} ${data.skills}`,
      sub: `${data.lang === 'zh' ? '成就' : 'Achievements'} ${data.achievementsCount}/${data.totalAchievements}`,
      valColor: '#0f172a',
    },
  ];

  metrics.forEach((m, i) => {
    const bx = cardX + 44 + i * (boxW + boxGap);
    drawRoundedRect(ctx, bx, gridY, boxW, boxH, 20);
    ctx.fillStyle = '#f3efe8';
    ctx.fill();
    ctx.strokeStyle = '#e4dfd6';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = `700 16px ${fontSans}`;
    ctx.fillText(m.label, bx + 22, gridY + 38);

    ctx.fillStyle = m.valColor;
    drawFittedText(ctx, m.val, bx + 22, gridY + 86, boxW - 44, 30, 20, fontMono, 800);

    ctx.fillStyle = '#475569';
    ctx.font = `500 17px ${fontSans}`;
    drawWrappedText(ctx, m.sub, bx + 22, gridY + 122, boxW - 44, 22, 1);
  });

  // 7. Visual Journey Highlights Grid (2x2 Thumbnail Cards)
  const [friendImg, districtImg, activityImg, housingImg] = await Promise.all([
    data.bestFriendAvatarSrc ? loadImage(data.bestFriendAvatarSrc) : Promise.resolve(null),
    data.topDistrictImgSrc ? loadImage(data.topDistrictImgSrc) : Promise.resolve(null),
    data.topActivityImgSrc ? loadImage(data.topActivityImgSrc) : Promise.resolve(null),
    data.housingImgSrc ? loadImage(data.housingImgSrc) : Promise.resolve(null),
  ]);

  const hlY = gridY + boxH + 28;
  drawRoundedRect(ctx, cardX + 44, hlY, hlW, hlH, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e5e0d8';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#e11d48';
  ctx.font = `800 22px ${fontSans}`;
  ctx.fillText(
    data.lang === 'zh' ? '✨ 狮城生存高光足迹' : '✨ LION CITY JOURNEY HIGHLIGHTS',
    cardX + 74,
    hlY + 46
  );

  // Right-aligned global rank badge (accurate — never says "of 10")
  if (data.isVictory && data.leaderboardRank) {
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0f766e';
    ctx.font = `700 18px ${fontMono}`;
    ctx.fillText(
      data.lang === 'zh'
        ? `全服风云榜 #${data.leaderboardRank}`
        : `GLOBAL RANK #${data.leaderboardRank}`,
      cardX + 44 + hlW - 30,
      hlY + 45
    );
    ctx.textAlign = 'left';
  }

  const hlCards = [
    {
      label: data.lang === 'zh' ? '最铁好友' : 'BEST FRIEND',
      value: data.bestFriendName ?? (data.lang === 'zh' ? '独行狮城' : 'Solo Wanderer'),
      img: friendImg,
      isCircle: true,
      fallbackEmoji: '🤝',
    },
    {
      label: data.lang === 'zh' ? '最常造访街区' : 'FAVORITE DISTRICT',
      value: data.topDistrictName,
      img: districtImg,
      isCircle: false,
      fallbackEmoji: '📍',
    },
    {
      label: data.lang === 'zh' ? '最常参与活动' : 'SIGNATURE ACTIVITY',
      value: data.topActivityName ?? (data.lang === 'zh' ? '努力搬砖打拼' : 'Relentless Hustle'),
      img: activityImg,
      isCircle: false,
      fallbackEmoji: '⚡',
    },
    {
      label: data.lang === 'zh' ? '最终落脚住所' : 'FINAL HOME',
      value: data.housingName,
      img: housingImg,
      isCircle: false,
      fallbackEmoji: '🏠',
    },
  ];

  const tileGap = 16;
  const tileW = (hlW - 60 - tileGap) / 2;
  const tileH = 108;
  const tileStartX = cardX + 74;
  const tileStartY = hlY + 68;

  hlCards.forEach((tile, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const tx = tileStartX + col * (tileW + tileGap);
    const ty = tileStartY + row * (tileH + tileGap);

    drawRoundedRect(ctx, tx, ty, tileW, tileH, 16);
    ctx.fillStyle = '#f8f6f1';
    ctx.fill();
    ctx.strokeStyle = '#e7e2d9';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const thumbX = tx + 14;
    const thumbY = ty + 14;
    const thumbW = tile.isCircle ? 80 : 124;
    const thumbH = 80;

    if (tile.img) {
      ctx.save();
      if (tile.isCircle) {
        ctx.beginPath();
        ctx.arc(thumbX + thumbW / 2, thumbY + thumbH / 2, thumbH / 2, 0, Math.PI * 2);
        ctx.closePath();
      } else {
        drawRoundedRect(ctx, thumbX, thumbY, thumbW, thumbH, 12);
      }
      ctx.clip();
      drawImageCover(ctx, tile.img, thumbX, thumbY, thumbW, thumbH);
      ctx.restore();
    } else {
      drawRoundedRect(ctx, thumbX, thumbY, thumbW, thumbH, tile.isCircle ? 40 : 12);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.font = `700 32px ${fontSans}`;
      ctx.fillStyle = '#475569';
      ctx.fillText(tile.fallbackEmoji, thumbX + thumbW / 2, thumbY + 52);
      ctx.textAlign = 'left';
    }

    const txtX = thumbX + thumbW + 16;
    const txtW = tileW - (thumbW + 44);
    ctx.fillStyle = '#64748b';
    ctx.font = `700 13px ${fontSans}`;
    ctx.fillText(tile.label, txtX, ty + 34);

    ctx.fillStyle = '#0f172a';
    ctx.font = `700 20px ${fontSans}`;
    drawWrappedText(ctx, tile.value, txtX, ty + 62, txtW, 25, 2);
  });

  // 7b. All Unlocked Achievements Pills
  if (pillRows.length > 0) {
    const achHeaderY = tileStartY + 2 * tileH + tileGap + 24;
    ctx.beginPath();
    ctx.moveTo(tileStartX, achHeaderY - 12);
    ctx.lineTo(tileStartX + pillAreaW, achHeaderY - 12);
    ctx.strokeStyle = '#efeae2';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.font = `800 16px ${fontSans}`;
    ctx.fillText(
      data.lang === 'zh'
        ? `🏆 本局解锁成就 (${achList.length}/${data.totalAchievements})`
        : `🏆 ACHIEVEMENTS UNLOCKED (${achList.length}/${data.totalAchievements})`,
      tileStartX,
      achHeaderY + 14
    );

    let py = achHeaderY + 32;
    for (const row of pillRows) {
      let px = tileStartX;
      for (const a of row) {
        const bg =
          a.tier === 'legendary'
            ? '#fef3c7'
            : a.tier === 'epic'
            ? '#ffe4e6'
            : a.tier === 'rare'
            ? '#e0f2fe'
            : '#f1f5f9';
        const border =
          a.tier === 'legendary'
            ? '#f59e0b'
            : a.tier === 'epic'
            ? '#fb7185'
            : a.tier === 'rare'
            ? '#38bdf8'
            : '#cbd5e1';
        const fg =
          a.tier === 'legendary'
            ? '#92400e'
            : a.tier === 'epic'
            ? '#9f1239'
            : a.tier === 'rare'
            ? '#075985'
            : '#334155';

        drawRoundedRect(ctx, px, py, a.w, pillH, 21);
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = fg;
        ctx.font = `700 17px ${fontSans}`;
        ctx.fillText(`${a.icon} ${a.title}`, px + 16, py + 27, a.w - 32);
        px += a.w + pillGapX;
      }
      py += pillH + pillGapY;
    }
  }

  // 8. Footer Callout + Game URL
  const footerY = cardY + cardH - 58;
  ctx.fillStyle = '#64748b';
  ctx.font = `600 20px ${fontSans}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    data.lang === 'zh'
      ? '《新加坡浮生记》— 你也会在里面看到一点自己的影子'
      : 'You will see a little piece of your own story in it.',
    W / 2,
    footerY
  );
  if (data.gameUrl) {
    ctx.fillStyle = '#0f766e';
    ctx.font = `700 18px ${fontMono}`;
    ctx.fillText(data.gameUrl.replace(/^https?:\/\//, ''), W / 2, footerY + 28);
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.95);
  });
}
