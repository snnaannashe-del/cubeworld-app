/* ═══════════════════════════════════════════════════════════════════════
   ENGLISH (CANADA) — поправки поверх lang/en.js

       lang/en-CA.js      (машинка — shared/lang.js)

   Полный английский словарь один: lang/en.js, он американский.
   Здесь только слова, которые в Канаде пишут иначе. Если слова нет
   в этом файле, берётся американское, а не русское.

   Канада пишет по-британски colour и cancelled, но по-американски
   окончание -ize: organize, recognize. Поэтому её поправки совпадают
   с британскими только там, где -ize не участвует.

   ── ЭТОТ ФАЙЛ СОБИРАЕТСЯ ПО ПРАВИЛУ, А НЕ ПИШЕТСЯ РУКАМИ ──
   Правило простое: пройти по английскому словарю и заменить слова
   из списка написаний. Поэтому, когда в lang/en.js прибавляются
   строки, поправки надо пересобрать — иначе новое слово в Британии
   останется американским, и никто этого не заметит. Так и вышло:
   словарь дорос до 2295 строк, а поправок оставалось 17, написанных
   когда-то давно.

   И обратное тоже важно: в lang/en.js не должно быть британских
   написаний. Их туда занесло — «Cube colour», «Neighbour»,
   «Jewellery», — и американцы читали британское. Исправлено.
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('en-CA', {
'Взять цвет с экрана': 'Pick a colour from the screen',
'Загрузка отменена': 'Upload cancelled',
'Натянется на фигуру вместо цвета. Ролик, до тридцати секунд.': 'It wraps the figure instead of a colour. A video, up to thirty seconds.',
'Отменённый звонок': 'Cancelled call',
'Размеры и цвета': 'Sizes and colours',
'Свой цвет': 'Custom colour',
'Своё фото обрежется по центру под 9:16 и ужмётся до 720 точек в ширину.': 'Your photo is cropped from the centre to 9:16 and shrunk to 720 pixels wide.',
'Сосед': 'Neighbour',
'Украшения': 'Jewellery',
'Установка отменена': 'Installation cancelled',
'Цвет': 'Colour',
'Цвет значков': 'Icon colour',
'Цвет и движение смайлов': 'Emoji colour and motion',
'Цвет кисти': 'Brush colour',
'Цвет кнопок': 'Button colour',
'Цвет куба': 'Cube colour',
'Цвет основной': 'Main colour',
'Цвет оттиска': 'Stamp colour',
'Цвет текста': 'Text colour',
'Цвет цены': 'Price colour',
'Цвета': 'Colours',
'Эту заявку уже не отменить': 'This request can no longer be cancelled',
'отменён': 'cancelled',
  'Цвет поля': 'Field colour',
  'Цвет за полем': 'Colour behind the field',
  'Качество картинки': 'Picture quality',
  'Объёмный мир': '3D world',
  'Рисует видеокарта: настоящий свет и глубина. Процессор свободнее, кадры ровнее. Выключи, если что-то не так.': 'Drawn by the graphics card: real light and depth. The processor is freer, frames steadier. Turn it off if something looks wrong.',
  'Объёмный мир включён': '3D world is on',
  'Вернулись в плоский мир': 'Back to the flat world',
  'Этот браузер не умеет трёхмерный мир': 'This browser cannot do the 3D world',
  'Трёхмерный мир не завёлся, остаёмся в плоском': 'The 3D world did not start, staying flat',
  /* v=1252 · карта миссий */
  'Цвета под себя': 'Colours your way',
  'Поменяй тему, основной цвет или цвет значков. Выбор сохранится и будет таким же на всех твоих устройствах.': 'Change the theme, the main colour or the icon colour. Your choice is saved and looks the same on all your devices.',
});
