// 行程資料分別存放在 site/days/12-05.js ～ 12-12.js，本檔負責組合與畫面呈現。
const trips = [{
  title: '十二月八日行',
  dates: '12/5 至 12/12',
  days: window.TRIP_DAYS || []
}];

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function openSchedule(schedule) {
  const dialog = document.createElement('dialog');
  dialog.className = 'schedule-dialog';
  dialog.setAttribute('aria-labelledby', 'schedule-title');
  const header = document.createElement('div');
  header.className = 'schedule-header';
  const title = element('h3', schedule.title);
  title.id = 'schedule-title';
  const close = element('button', '×');
  close.type = 'button';
  close.className = 'schedule-close';
  close.setAttribute('aria-label', '關閉快速通關時間');
  close.addEventListener('click', () => dialog.close());
  header.append(title, close);
  const list = document.createElement('ul');
  list.className = 'pass-schedule';
  list.setAttribute('role', 'list');
  schedule.items.forEach(item => {
    const row = document.createElement('li');
    if (item.time) row.append(element('span', item.time));
    else row.className = 'untimed';
    row.append(element(item.bold ? 'strong' : 'span', item.text));
    list.append(row);
  });
  dialog.append(header, list);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}

function showTrip(trip) {
  const article = document.createElement('article');
  article.append(element('h3', trip.title), element('p', '選擇日期查看當天行程。'));
  const menu = document.createElement('div');
  menu.className = 'day-grid';
  menu.setAttribute('role', 'group');
  menu.setAttribute('aria-label', trip.dates + '每日行程');
  const sheet = document.createElement('div');
  sheet.className = 'sheet';
  sheet.setAttribute('aria-live', 'polite');
  const reminders = document.createElement('ul');
  reminders.className = 'travel-notes trip-reminders';
  reminders.setAttribute('role', 'list');

  function createTripGallery(photoGroup, id, label) {
    const photos = document.createElement('div');
    photos.className = 'trip-photos' + (photoGroup.photoMode === 'overlay' && photoGroup.photos.length > 1 ? ' photo-carousel' : '');
    const gallery = document.createElement('div');
    gallery.className = 'hotel-gallery';
    gallery.id = id;
    gallery.setAttribute('aria-label', label + '照片');
    photoGroup.photos.forEach(photo => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hotel-photo';
      button.setAttribute('aria-label', '放大' + photo.alt);
      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = photo.alt;
      image.loading = 'lazy';
      image.width = 600;
      image.height = 600;
      button.append(image);
      gallery.append(button);
    });
    const controls = document.createElement('div');
    controls.className = 'gallery-controls';
    const previous = element('button', photoGroup.photoMode === 'overlay' ? '‹' : '←');
    const next = element('button', photoGroup.photoMode === 'overlay' ? '›' : '→');
    [previous, next].forEach((button, i) => {
      button.type = 'button';
      button.dataset.galleryStep = i ? '1' : '-1';
      button.setAttribute('aria-controls', gallery.id);
      button.setAttribute('aria-label', i ? '下一張照片' : '上一張照片');
    });
    const count = document.createElement('span');
    count.className = 'gallery-count';
    count.setAttribute('aria-live', 'polite');
    controls.append(previous, count, next);
    photos.append(gallery, controls);
    return photos;
  }

  // 單日與分組共用同一套時間軸、文字與照片呈現。
  function renderItems(items, target, galleryPrefix) {
    if (items.length) {
      const list = document.createElement('ol');
      list.className = 'trip-timeline';
      items.forEach(item => {
        if (typeof item === 'string') { list.append(element('li', item)); return; }
        const row = document.createElement('li');
        if (item.time) {
          const time = element('time', item.time);
          time.dateTime = item.time;
          if (item.highlightTime) time.classList.add('timeline-time-highlight');
          row.append(time);
        }
        const content = document.createElement('div');
        content.className = 'timeline-content';
        // 黃色畫線粗體稱為「大標」；大標獨立一行，一般文字一律從下一段開始。
        if (item.highlight) {
          const title = document.createElement('p');
          title.append(element('strong', item.highlight));
          content.append(title);
        }
        if (item.text) content.append(element('p', item.text));
        const galleryId = 'trip-gallery-' + galleryPrefix + '-' + list.children.length;
        for (const [index, note] of (item.notes || []).entries()) {
          if (note.photos?.length) {
            content.append(createTripGallery(note, galleryId + '-note-' + index, note.photoLabel));
            continue;
          }
          const paragraph = document.createElement('p');
          if (typeof note === 'string') paragraph.textContent = note;
          else if (note.highlight && !note.badge) paragraph.append(element('strong', note.highlight));
          else if (note.line || note.badge) {
            paragraph.className = 'transit-note';
            if (note.routeBelow) paragraph.classList.add('transit-note-stacked');
            const line = document.createElement('span');
            line.className = 'transit-line';
            const icon = element('span', note.icon || '🚈');
            icon.setAttribute('aria-hidden', 'true');
            const label = element('span', note.line || '');
            if (note.badge) {
              const badge = element('span', note.badge);
              badge.className = 'transit-line-badge';
              if (note.badgeColor) badge.dataset.color = note.badgeColor;
              const trainName = document.createElement('span');
              trainName.className = 'transit-badge-group';
              trainName.append(badge, note.badgeSuffix || '');
              label.append(trainName);
              if (note.highlight) label.append(' ', element('strong', note.highlight));
            }
            if (note.href) {
              const link = element('a', note.text);
              link.href = note.href;
              label.append(link);
            }
            for (const detail of note.details || []) {
              label.append(document.createElement('br'));
              if (typeof detail === 'string') {
                label.append(detail);
                continue;
              }
              const text = detail.emphasis ? element('span', detail.emphasis) : element('b', detail.bold);
              if (detail.emphasis) text.className = 'time-emphasis';
              label.append(text, detail.suffix || '');
            }
            line.append(icon, label);
            paragraph.append(line);
            if (note.route) {
              const route = element('span', note.route);
              route.className = 'transit-route';
              paragraph.append(route);
            }
            if (note.followUp) {
              const followUp = typeof note.followUp === 'string'
                ? element('span', note.followUp)
                : element('b', note.followUp.bold);
              followUp.className = 'transit-follow-up';
              paragraph.append(followUp);
            }
          } else if (note.href || note.parts) {
            for (const part of note.parts || [note]) {
              if (typeof part === 'string') {
                paragraph.append(part);
                continue;
              }
              if (part.bold) {
                paragraph.append(element('b', part.bold));
                continue;
              }
              const link = element('a', part.text);
              link.href = part.href;
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
              paragraph.append(link);
            }
          } else {
            const emphasis = element('span', note.emphasis);
            emphasis.className = 'time-emphasis';
            paragraph.append(note.prefix, emphasis, note.suffix);
          }
          content.append(paragraph);
        }
        if (item.photos?.length) {
          const photos = createTripGallery(item, galleryId, item.highlight);
          if (item.photosBelowHeading && item.highlight) {
            content.firstElementChild.after(photos);
          } else {
            content.append(photos);
          }
        }
        row.append(content);
        list.append(row);
      });
      target.append(list);
      initializePhotoGalleries(target);
    } else {
      target.append(element('p', '當天的地點、時間與交通安排待補。'));
    }
  }

  function reminderRow(note) {
    const row = document.createElement('li');
    const dot = document.createElement('span');
    dot.className = 'note-dot';
    dot.setAttribute('aria-hidden', 'true');
    const content = document.createElement(note.bold ? 'strong' : 'span');
    if (typeof note === 'string') content.textContent = note;
    else if (note.dialog) {
      const trigger = element('button', note.text);
      trigger.type = 'button';
      trigger.className = 'text-link';
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.addEventListener('click', () => openSchedule(note.dialog));
      content.append(note.prefix || '', trigger, note.suffix || '');
    } else {
      for (const part of note.parts || [note]) {
        if (typeof part === 'string') {
          content.append(part);
          continue;
        }
        if (part.highlight) {
          const highlight = element('span', part.highlight);
          highlight.className = 'reminder-highlight';
          content.append(highlight);
          continue;
        }
        const link = element('a', part.text);
        link.href = part.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        content.append(part.prefix || '', link, part.suffix || '');
      }
    }
    row.append(dot, content);
    return row;
  }

  function selectDay(day, index) {
    Array.from(menu.children).forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
    });
    const dayHeading = element('h3', day.title + '｜第 ' + (index + 1) + ' 天');
    if (day.subtitle) {
      const subtitle = element('span', day.subtitle);
      subtitle.className = 'day-subtitle';
      dayHeading.append(subtitle);
    }
    sheet.replaceChildren(dayHeading);
    sheet.classList.toggle('grouped-day', Boolean(day.groups?.length));
    if (day.groups?.length) {
      day.groups.forEach((group, groupIndex) => {
        const panel = document.createElement('div');
        panel.className = 'sheet trip-group';
        panel.append(element('h3', group.title));
        renderItems(group.items || [], panel, index + '-' + groupIndex);
        if (group.reminders?.length) {
          const groupReminders = document.createElement('ul');
          groupReminders.className = 'travel-notes trip-reminders';
          groupReminders.setAttribute('role', 'list');
          groupReminders.setAttribute('aria-label', group.title + '提醒');
          groupReminders.append(...group.reminders.map(reminderRow));
          panel.append(groupReminders);
        }
        sheet.append(panel);
      });
    } else renderItems(day.items || [], sheet, index);
    reminders.setAttribute('aria-label', day.title + '行程提醒');
    reminders.replaceChildren(...(day.reminders || []).map(reminderRow));
    reminders.hidden = !day.reminders?.length;
  }

  trip.days.forEach((day, i) => {
    const button = element('button', day.title);
    button.type = 'button';
    button.addEventListener('click', () => selectDay(day, i));
    menu.append(button);
  });
  if (trip.days.length) selectDay(trip.days[0], 0);
  article.append(menu, sheet, reminders);
  return article;
}

const list = document.getElementById('trip-list');
if (list && trips.length) list.replaceChildren(...trips.map(showTrip));

// 各人的勾選只儲存在自己的瀏覽器，不上傳到公開網站。
for (const box of document.querySelectorAll('.checks input')) {
  const key = 'travel-site:dec05-12:check:' + box.value;
  try { box.checked = localStorage.getItem(key) === '1'; } catch { /* 仍可勾選 */ }
  box.addEventListener('change', () => {
    try {
      if (box.checked) localStorage.setItem(key, '1');
      else localStorage.removeItem(key);
    } catch { /* 儲存空間不可用時保留本頁勾選狀態 */ }
  });
}
