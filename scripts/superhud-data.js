const hudData = [
  [
    "intro",
    [
      "Введение",
      "Introduction"
    ],
    [
      [
        null,
        [
          "Файлы интерфейса хранятся в `./osp/hud/` с расширением `.cfg`.\nВыберите конфиг командой `ch_file`, включите SuperHUD через `cg_shud` и примените изменения командой `reloadHUD`.\n```\ncg_shud 1\nch_file \"myhud\"\nreloadHUD\n```",
          "Save your `.cfg` files in `./osp/hud/`.\nSelect a configuration with `ch_file`, enable SuperHUD with `cg_shud` and apply changes with `reloadHUD`.\n```\ncg_shud 1\nch_file \"myhud\"\nreloadHUD\n```"
        ]
      ],
      [
        [
          "Синтаксис",
          "Syntax"
        ],
        [
          "Синтаксис аналогичен синтаксису CPMA:\n\n```\nELEMENT\n{\n    ELEMENT_COMMAND VALUE #комментарий\n    ELEMENT_COMMAND VALUE\n}\n\n# комментарий\nELEMENT { ELEMENT_COMMAND VALUE; ELEMENT_COMMAND VALUE; }\n```",
          "Syntax follows CPMA conventions:\n\n```\nELEMENT\n{\n    ELEMENT_COMMAND VALUE #comment\n    ELEMENT_COMMAND VALUE\n}\n\n# comment\nELEMENT { ELEMENT_COMMAND VALUE; ELEMENT_COMMAND VALUE; }\n```"
        ]
      ]
    ]
  ],
  [
    "elements",
    [
      "Элементы",
      "Elements"
    ],
    [
      [
        [
          "!DEFAULT",
          "!DEFAULT"
        ],
        [
          "Дефолтные команды.",
          "Default settings"
        ],
        [
          "- Используется для установки дефолтовых значений команд для последующих элементов. Для отмены используйте пустой элемент: `!DEFAULT {}`",
          "Sets defaults for following elements. Reset with `!DEFAULT {}`."
        ]
      ],
      [
        [
          "exec / execute",
          "exec / execute"
        ],
        [
          "Выполнение консольных команд при загрузке конфига.",
          "Run console commands when loading a HUD"
        ],
        [
          "- Выполняет консольные команды при загрузке конфига худа.\n- Команды указываются внутри фигурных скобок, разделяются пробелами или переносами строк.\n- Можно использовать несколько команд, разделяя их пробелами или точкой с запятой.\n\n**Синтаксис:**\n```\nexec {\n    cg_fov 100\n    exec myconfig.cfg\n}\n\nexecute { cg_fov 100; exec myconfig.cfg }\n```\n\n**Примечание:** Элемент выполняется только при загрузке конфига, не отрисовывается на экране.",
          "Runs console commands only at HUD load, without drawing anything. Separate commands inside braces with spaces, line breaks or semicolons. Example: `execute { cg_fov 100; exec myconfig.cfg }`"
        ]
      ],
      [
        [
          "grid",
          "grid"
        ],
        [
          "Вывод сетка для выравнивания",
          "Alignment grid"
        ],
        [
          "- Rect {x y w h} - Смещение сетки по x и y (начальная точка), w и h - размер ячейки (ширина и высота).\n- Советую использовать смещение -0.5 -0.5\n- Color - основной цвет линий сетки.\n- Color2 (опционально) - второстепенный цвет. Если задан, линии сетки будут чередоваться между основным цветом (Color) и второстепенным (Color2).\n- Style 1 - выводит подписи только вдоль верхнего и левого края сетки.\n  - Текст считывается автоматически из шага сетки: по горизонтали — rect.w, по вертикали — rect.h.\n  - Размер шрифта принудительно вычисляется как rect.w / 4 и rect.h / 2.5.\n  - Выбор шрифта осуществляется через `font`.\n  - `text` игнорируется для этого режима.",
          "Rect x y offsets the grid (recommended -0.5 -0.5), w h set cell size. Color sets line color. Optional Color2 alternates lines. Style 1 labels the top and left edges using rect.w and rect.h as steps. Font dimensions are rect.w / 4 and rect.h / 2.5. Select with font. Text is ignored."
        ]
      ],
      [
        [
          "PreDecorate",
          "PreDecorate"
        ],
        [
          "Отрисовка разделителей и т.п.",
          "Dividers and decorations"
        ]
      ],
      [
        [
          "AmmoMessage",
          "AmmoMessage"
        ],
        [
          "Сообщение Low ammo/Out of ammo.",
          "Low ammo or out of ammo warning"
        ]
      ],
      [
        [
          "AttackerIcon",
          "AttackerIcon"
        ],
        [
          "Иконка последнего кто вас атаковал",
          "Last attacker’s icon"
        ]
      ],
      [
        [
          "AttackerName",
          "AttackerName"
        ],
        [
          "Ник последнего кто вас атаковал",
          "Last attacker’s name"
        ]
      ],
      [
        [
          "Chat1 - Chat16",
          "Chat1 - Chat16"
        ],
        [
          "Строки чата. Сообщение появляется сначала в Chat1.",
          "Chat lines, newest in Chat1"
        ],
        [
          "- Сообщение появляется сначала в Сhat1 и по мере поступления новых сообщений сдвигается в следующие элементы.\n- Rect (3 аргумент) - устанавливает масимальную ширину строчки",
          "Messages start at Chat1 and move down as new ones arrive. The third Rect argument sets the maximum line width."
        ]
      ],
      [
        [
          "FlagStatus_NME",
          "FlagStatus_NME"
        ],
        [
          "Статус флага вражеской команды.",
          "Enemy flag status"
        ]
      ],
      [
        [
          "FlagStatus_OWN",
          "FlagStatus_OWN"
        ],
        [
          "Статус флага своей команды.",
          "Own flag status"
        ],
        [
          "**FlagStatus_OWN / FlagStatus_NME / FlagStatus_CARRY**\n- `FlagStatus_OWN` / `FlagStatus_NME` — статус флага своей и вражеской команды (на базе, у игрока, брошен); вид иконки зависит от состояния.\n- `FlagStatus_CARRY` — только пока вы несёте флаг; всегда одна и та же картинка (без состояний база/брошен). Какой флаг несёте (красный, синий, нейтральный), определяется автоматически.\n- Для `FlagStatus_CARRY` можно задать свою иконку: `image \"icons/your_icon.tga\"` (или путь к shader). Без `image` используется стандартная иконка флага. Цвет — `color`, размер и выравнивание — `rect`, `imageAlignh`, `imageAlignv`.",
          "**FlagStatus_OWN / FlagStatus_NME / FlagStatus_CARRY**\nOWN and NME icons indicate base, carried or dropped status. CARRY appears only while carrying a flag and detects red, blue or neutral automatically. Replace the default static icon via `image \"icons/your_icon.tga\"` or a shader. Use color, rect, imageAlignh and imageAlignv to adjust it."
        ]
      ],
      [
        [
          "FlagStatus_CARRY",
          "FlagStatus_CARRY"
        ],
        [
          "Иконка несомого флага (опц. своя через image).",
          "Carried flag icon, customizable via image"
        ]
      ],
      [
        [
          "FollowMessage",
          "FollowMessage"
        ],
        [
          "Сообщение \"Following PlayerName\".",
          "Following PlayerName message"
        ]
      ],
      [
        [
          "respawnmessage",
          "respawnmessage"
        ],
        [
          "Показывает, когда после смерти можно возродиться нажатием кнопки атаки.",
          "Shows when you can press fire to respawn after death."
        ],
        [
          "- В сообщении `Respawn in 2s (5s)` первое число показывает, через сколько секунд можно возродиться вручную, второе — когда игра возродит вас автоматически.\n- `Respawn` означает, что уже можно нажать атаку. Работает на серверах OSP2-BE вне Freeze. По умолчанию действует `visflags dead`.",
          "- In `Respawn in 2s (5s)`, the first timer counts down to manual respawn. The second counts down to automatic respawn.\n- `Respawn` means you can press fire now. Available on OSP2-BE servers outside Freeze. The default is `visflags dead`."
        ]
      ],
      [
        [
          "FPS",
          "FPS"
        ],
        [
          "Счетчик FPS.",
          "Frames per second"
        ],
        [
          "- Style 1 - число FPS без суффикса \"fps\"",
          "Style 1 hides the fps suffix."
        ]
      ],
      [
        [
          "FragMessage",
          "FragMessage"
        ],
        [
          "Сообщение о полученном фраге.",
          "Frag notification"
        ]
      ],
      [
        [
          "Announcer",
          "Announcer"
        ],
        [
          "Слова диктора текстом: 4 последние фразы (cg_announcerText). direction B - новая снизу (по умолчанию), T - новая сверху.",
          "Last four announcer lines (cg_announcerText). Direction B puts new lines at the bottom (default), T at the top."
        ]
      ],
      [
        [
          "KillConfirm",
          "KillConfirm"
        ],
        [
          "Kill Confirm: \"Kill confirmed\" / \"Kill returned\".",
          "Kill confirmed or Kill returned"
        ]
      ],
      [
        [
          "centermessage",
          "centermessage"
        ],
        [
          "Выводит центральные сообщения сервера, например приветствие.",
          "Displays center-screen server messages such as a welcome message."
        ],
        [
          "- Третий параметр `Rect` задаёт число символов до переноса строки. При `0` строка вмещает 40 символов.",
          "- The third `Rect` value sets the number of characters per line. A value of `0` gives 40 characters."
        ]
      ],
      [
        [
          "GameTime",
          "GameTime"
        ],
        [
          "Игровое время.",
          "Game clock"
        ]
      ],
      [
        [
          "ItemPickup",
          "ItemPickup"
        ],
        [
          "Название подобранного итема и игровое время.",
          "Item name and pickup time"
        ],
        [
          "- Style 2 - вывод времени подбора предмета (без названия предмета)\n- Style 3 - вывод имени предмета (без времени)",
          "Style 2 shows only pickup time. Style 3 shows only the item name."
        ]
      ],
      [
        [
          "ItemPickupIcon",
          "ItemPickupIcon"
        ],
        [
          "Изображение подобранного итема.",
          "Picked-up item icon"
        ]
      ],
      [
        [
          "LocalTime",
          "LocalTime"
        ],
        [
          "Реальное время.",
          "Local time"
        ],
        [
          "- Style 1 - 12-часовой формат времени",
          "Style 1 uses a 12-hour clock."
        ]
      ],
      [
        [
          "LocalDate",
          "LocalDate"
        ],
        [
          "Реальная дата.",
          "Local date"
        ],
        [
          "- Style 1 - ММ.ДД.ГГГГ (MM.DD.YYYY)",
          "Style 1 uses MM.DD.YYYY."
        ]
      ],
      [
        [
          "Name_NME",
          "Name_NME"
        ],
        [
          "Имя врага или вражеской команды.",
          "Opponent or enemy team name"
        ]
      ],
      [
        [
          "Name_OWN",
          "Name_OWN"
        ],
        [
          "Свое имя или имя команды.",
          "Your name or team name"
        ]
      ],
      [
        [
          "NetGraph",
          "NetGraph"
        ],
        [
          "Лагометр.",
          "Lagometer"
        ]
      ],
      [
        [
          "NetGraphPing",
          "NetGraphPing"
        ],
        [
          "Ping.",
          "Ping"
        ]
      ],
      [
        [
          "Obituary1 - Obituary8",
          "Obituary1 - Obituary8"
        ],
        [
          "Некролог (сообщения о смертях)",
          "Death notices"
        ],
        [
          "- Styles - битмаска (по умолчанию 4+8 включено)\n- Style 1 - цвет команды на фоне ника, при этом можно задать прозрачность фона через `BgColor`.\n- Style 2 - ники игроков окрашены в цвет команды.\n- Style 4 - цвет меняется только у союзников\n- Style 8 - цвет меняется только у врагов\n- Выделение событий клиента через bgcolor, первые 3 аргумента, т.е. RGB. Например `BgColor 0.3 0.3 0.3 0.3` Будет выделять ваши события прозрачным белым \n- Так же выделить события можно и рамкой, `border 1 1 1 1` и `borderColor 1 1 1 1`",
          "Style bitmask defaults to 4+8. 1 uses team backgrounds with BgColor opacity. 2 colors names by team. 4 changes teammates only, 8 enemies only. Highlight local events with BgColor RGB, e.g. `BgColor 0.3 0.3 0.3 0.3`, or use `border 1 1 1 1` and `borderColor 1 1 1 1`."
        ]
      ],
      [
        [
          "PlayerSpeed",
          "PlayerSpeed"
        ],
        [
          "Скорость игрока.",
          "Player speed"
        ]
      ],
      [
        [
          "Powerup1_icon - Powerup8_icon",
          "Powerup1_icon - Powerup8_icon"
        ],
        [
          "Иконка поверапа.",
          "Powerup icon"
        ]
      ],
      [
        [
          "Powerup1_time - Powerup8_time",
          "Powerup1_time - Powerup8_time"
        ],
        [
          "Оставшееся время действия поверапа.",
          "Remaining powerup time"
        ]
      ],
      [
        [
          "RankMessage",
          "RankMessage"
        ],
        [
          "Ранг в таблице. Видно при получении фрага.",
          "Scoreboard rank after a frag"
        ]
      ],
      [
        [
          "Score_Limit",
          "Score_Limit"
        ],
        [
          "Лимит очков.",
          "Score limit"
        ],
        [
          "**Score_Limit, Timelimit**\n- Команда `Text` задаёт свой текст, который выводится перед числовым значением (без `Text` — только число). Пример: `text \"Limit: \"` → `Limit: 20`",
          "**Score_Limit, Timelimit**\nText prefixes the value. Without Text only the number appears. Example: `text \"Limit: \"` produces Limit: 20."
        ]
      ],
      [
        [
          "Timelimit",
          "Timelimit"
        ],
        [
          "Лимит времени матча (минуты).",
          "Match time limit in minutes"
        ]
      ],
      [
        [
          "Score_NME",
          "Score_NME"
        ],
        [
          "Очки врага/команды или лидирующего игрока.",
          "Opponent, enemy team or leader score"
        ]
      ],
      [
        [
          "Score_OWN",
          "Score_OWN"
        ],
        [
          "Собственные очки или очки своей команды.",
          "Your score or team score"
        ]
      ],
      [
        [
          "Specmessage",
          "Specmessage"
        ],
        [
          "Сообщение SPECTATOR.",
          "SPECTATOR message"
        ]
      ],
      [
        [
          "Spectators",
          "Spectators"
        ],
        [
          "Ники наблюдателей за вами/наблюдаемым",
          "Players watching you or the player you follow"
        ],
        [
          "- style 2 - убрать надпись \"Spectators:\"\n- `rect h` — максимум строк с никами (0 = без лимита). Заголовок не считается.",
          "Style 2 removes “Spectators:”. rect h limits name lines excluding the heading (0 means unlimited)."
        ]
      ],
      [
        [
          "Spectator_ItemSpawns",
          "Spectator_ItemSpawns"
        ],
        [
          "Таймеры респавна предметов (спек).",
          "Spectator item respawn timers"
        ],
        [
          "**Spectator_ItemSpawns / Spectator_ItemSpawnsRed / Spectator_ItemSpawnsBlue**\n- Таймеры респавна предметов для зрителя.\n- `Spectator_ItemSpawns` — все стороны; `Red` / `Blue` — фильтр по стороне.\n- По умолчанию вертикально: `rect w` — ширина, `rect h` — отступ между ячейками (`0` = 2).\n- Вертикально: `alignh L`/`R` — иконка слева/справа (без alignh: у Blue справа, иначе слева).\n- `alignh C` — горизонтально: `rect x` — центр блока, `rect w` — отступ, `rect h` — высота ячейки.\n- `alignv T`/`C` — иконка сверху, значение снизу; `alignv B` — наоборот.",
          "**Spectator_ItemSpawns / Spectator_ItemSpawnsRed / Spectator_ItemSpawnsBlue**\nSpectator respawn timers. Red and Blue filter by side. Vertical by default: rect w sets width, h sets spacing (0 means 2). alignh L/R places the icon left/right (right for Blue, left otherwise). alignh C switches to horizontal: rect x centers the block, w sets spacing and h sets cell height. alignv T/C places icons above values, B reverses them."
        ]
      ],
      [
        [
          "Spectator_ItemSpawnsRed",
          "Spectator_ItemSpawnsRed"
        ],
        [
          "Таймеры респавна предметов красной стороны (спек).",
          "Red side item respawn timers"
        ]
      ],
      [
        [
          "Spectator_ItemSpawnsBlue",
          "Spectator_ItemSpawnsBlue"
        ],
        [
          "Таймеры респавна предметов синей стороны (спек).",
          "Blue side item respawn timers"
        ]
      ],
      [
        [
          "Spectator_ItemPickups1 - Spectator_ItemPickups8",
          "Spectator_ItemPickups1 - Spectator_ItemPickups8"
        ],
        [
          "Лента подборов предметов (спек).",
          "Spectator item pickup feed"
        ],
        [
          "- Лента подборов предметов для зрителя. Сообщение появляется сначала в `Spectator_ItemPickups1` и сдвигается в следующие элементы.",
          "New spectator pickup messages appear in Spectator_ItemPickups1 and shift into subsequent slots."
        ]
      ],
      [
        [
          "StatusBar_ArmorBar",
          "StatusBar_ArmorBar"
        ],
        [
          "Полоска брони.",
          "Shows your armor as a bar."
        ],
        [
          "- `Style 1` меняет цвет в зависимости от здоровья.\n- `Style 2` накладывает полосы друг на друга. Цвета задают `color` и `color2`.\n- `Style 3` работает как второй стиль, но при низком здоровье учитывает порог `cg_healthLow`.\n- `Doublebar` включает двойную полосу. `Direction` задаёт направление заполнения.\n- `Image` и `Image2` задают текстуры двух слоёв. `AlignH` и `AlignV` выравнивают полосу относительно точки `x y` в `Rect`.",
          "- `Style 1` changes the color based on health.\n- `Style 2` overlays the bars using `color` and `color2`.\n- `Style 3` uses the same layout and switches colors at the `cg_healthLow` threshold.\n- `Doublebar` enables a double bar. `Direction` sets the fill direction.\n- `Image` and `Image2` set the layer textures. `AlignH` and `AlignV` align the bar relative to the `x y` anchor in `Rect`."
        ]
      ],
      [
        [
          "StatusBar_ArmorCount",
          "StatusBar_ArmorCount"
        ],
        [
          "Количество брони в единицах.",
          "Shows your armor as a number."
        ],
        [
          "- `Style 1` учитывает здоровье и броню. До `cg_healthLow` включительно используется цвет низкого здоровья, от `cg_healthMid` — `color2` (если задан), в остальных случаях — `color`.\n- `Style 2` ограничивает число значением 999. `Style 3` сочетает обе настройки.",
          "- `Style 1` uses effective health. At or below `cg_healthLow` the low health color applies. At or above `cg_healthMid` the counter uses `color2` if set. Otherwise it uses `color`.\n- `Style 2` caps the number at 999. `Style 3` combines both options."
        ]
      ],
      [
        [
          "StatusBar_ArmorIcon",
          "StatusBar_ArmorIcon"
        ],
        [
          "Иконка брони.",
          "Armor icon"
        ]
      ],
      [
        [
          "StatusBar_AmmoBar",
          "StatusBar_AmmoBar"
        ],
        [
          "Полоска боезапаса текущего оружия.",
          "Shows the ammo remaining for the current weapon."
        ],
        [
          "- `color` задаёт обычный цвет (по умолчанию белый), `color2` — цвет при нехватке патронов (красный).\n- `weaponMaxValue` задаёт максимум для каждого оружия парами «номер оружия, максимум». По умолчанию — 200. У Gauntlet нет боезапаса.\n- Пример: `weaponMaxValue 1 50 2 100`.\n- `Doublebar` включает двойную полосу. `Direction` задаёт направление заполнения.\n- `Image` и `Image2` задают текстуры двух слоёв. `AlignH` и `AlignV` выравнивают полосу относительно точки `x y` в `Rect`.",
          "- `color` sets the normal color (white by default). `color2` sets the low ammo color (red by default).\n- `weaponMaxValue` takes weapon ID and maximum pairs. The default is 200 per weapon. The Gauntlet uses no ammo.\n- Example: `weaponMaxValue 1 50 2 100`.\n- `Doublebar` enables a double bar. `Direction` sets the fill direction.\n- `Image` and `Image2` set the layer textures. `AlignH` and `AlignV` align the bar relative to the `x y` anchor in `Rect`."
        ]
      ],
      [
        [
          "StatusBar_AmmoCount",
          "StatusBar_AmmoCount"
        ],
        [
          "Счетчик патронов.",
          "Ammo count"
        ],
        [
          "- Цвет затенения значения при перезарядке можно установить через color2\n- Отключить затенение через style (любое значение), или установить для color2 значение равное color",
          "color2 sets reload shading. Disable shading by setting any style or matching color2 to color."
        ]
      ],
      [
        [
          "StatusBar_AmmoIcon",
          "StatusBar_AmmoIcon"
        ],
        [
          "Иконка патронов.",
          "Ammo icon"
        ]
      ],
      [
        [
          "StatusBar_HealthBar",
          "StatusBar_HealthBar"
        ],
        [
          "Полоска здоровья.",
          "Shows your health as a bar."
        ],
        [
          "- `Style 1` меняет цвет в зависимости от здоровья.\n- `Style 2` накладывает полосы друг на друга. Цвета задают `color` и `color2`.\n- `Style 3` работает как второй стиль, но при низком здоровье учитывает порог `cg_healthLow`.\n- `Doublebar` включает двойную полосу. `Direction` задаёт направление заполнения.\n- `Image` и `Image2` задают текстуры двух слоёв. `AlignH` и `AlignV` выравнивают полосу относительно точки `x y` в `Rect`.",
          "- `Style 1` changes the color based on health.\n- `Style 2` overlays the bars using `color` and `color2`.\n- `Style 3` uses the same layout and switches colors at the `cg_healthLow` threshold.\n- `Doublebar` enables a double bar. `Direction` sets the fill direction.\n- `Image` and `Image2` set the layer textures. `AlignH` and `AlignV` align the bar relative to the `x y` anchor in `Rect`."
        ]
      ],
      [
        [
          "StatusBar_HealthCount",
          "StatusBar_HealthCount"
        ],
        [
          "Количество здоровья в единицах.",
          "Shows your health as a number."
        ],
        [
          "- `Style 1` учитывает здоровье и броню. До `cg_healthLow` включительно используется цвет низкого здоровья, от `cg_healthMid` — `color2` (если задан), в остальных случаях — `color`.\n- `Style 2` ограничивает число значением 999. `Style 3` сочетает обе настройки.",
          "- `Style 1` uses effective health. At or below `cg_healthLow` the low health color applies. At or above `cg_healthMid` the counter uses `color2` if set. Otherwise it uses `color`.\n- `Style 2` caps the number at 999. `Style 3` combines both options."
        ]
      ],
      [
        [
          "StatusBar_HealthIcon",
          "StatusBar_HealthIcon"
        ],
        [
          "Иконка здоровья.",
          "Health icon"
        ]
      ],
      [
        [
          "TargetName",
          "TargetName"
        ],
        [
          "Имя игрока в прицеле.",
          "Name under crosshair"
        ]
      ],
      [
        [
          "TargetStatus",
          "TargetStatus"
        ],
        [
          "Здоровье/броня тиммейта под прицелом (текст).",
          "Target teammate health and armor as text"
        ]
      ],
      [
        [
          "TargetStatusBar",
          "TargetStatusBar"
        ],
        [
          "Полоска здоровья и брони союзника под прицелом.",
          "Shows the health and armor of the teammate under your crosshair."
        ],
        [
          "- `Style 1` подбирает цвет по здоровью и броне союзника.\n- `Style 2` использует `color` и `color2`.\n- `Style 3` при достижении порога `cg_healthLow` переключается на цвета `cg_healthColorLevels`.\n- `Doublebar` включает двойную полосу. `Direction` задаёт направление заполнения.\n- `Image` и `Image2` задают текстуры двух слоёв. `AlignH` и `AlignV` выравнивают полосу относительно точки `x y` в `Rect`.",
          "- `Style 1` colors the bar according to the target’s health and armor.\n- `Style 2` uses `color` and `color2`.\n- `Style 3` switches to `cg_healthColorLevels` at the `cg_healthLow` threshold.\n- `Doublebar` enables a double bar. `Direction` sets the fill direction.\n- `Image` and `Image2` set the layer textures. `AlignH` and `AlignV` align the bar relative to the `x y` anchor in `Rect`."
        ]
      ],
      [
        [
          "TeamCount_NME",
          "TeamCount_NME"
        ],
        [
          "Количество живых игроков во вражеской команде (только фриз).",
          "Enemies alive (Freeze only)"
        ]
      ],
      [
        [
          "TeamCount_OWN",
          "TeamCount_OWN"
        ],
        [
          "Количество живых игроков в своей команде (только фриз).",
          "Teammates alive (Freeze only)"
        ]
      ],
      [
        [
          "Team1-Team16",
          "Team1-Team16"
        ],
        [
          "Тимоверлей.",
          "Team overlay"
        ],
        [
          "- Style 1 - компактный режим, выводится только ник и здоровье\n- Style 2 - QL-like. `color` — HP, `color2` — AP.\n- rect x y w h - аргумент w задаёт ширину области ника (style 0/1) или блока ника/полос (style 2); h — высота строки (у style 2 ещё размер квадрата)",
          "Style 1 shows only name and health. Style 2 uses QL layout with color for HP and color2 for AP. rect w sets name width (0/1) or name and bars width (2). h sets row height and square size for style 2."
        ]
      ],
      [
        [
          "teamRed1-teamRed8 / teamBlue1-teamBlue8",
          "teamRed1-teamRed8 / teamBlue1-teamBlue8"
        ],
        [
          "Показывает наблюдателю составы красной и синей команд отдельно.",
          "Shows separate red and blue team rosters to spectators."
        ],
        [
          "- Нужны командный режим, `cg_drawTeamOverlay` и сервер OSP2-BE.\n- Настройки `style` и `rect` работают так же, как у `team1-8`.",
          "- Requires a team mode, `cg_drawTeamOverlay` and an OSP2-BE server.\n- Uses the same `style` and `rect` settings as `team1-8`."
        ]
      ],
      [
        [
          "TeamTask1 - TeamTask8",
          "TeamTask1 - TeamTask8"
        ],
        [
          "Строки тимтасков (командных задач).",
          "Team task lines"
        ],
        [
          "- Style 1 — белый очищенный ник отправителя (без ^-кодов в имени)",
          "Style 1 shows the sender’s name in white without color codes."
        ]
      ],
      [
        [
          "tempAcc_current",
          "tempAcc_current"
        ],
        [
          "Временная точность LG. Текущая",
          "Current temporary LG accuracy"
        ],
        [
          "- Битовая маска для `Style`:\n    1 - Дробное число с одним знакоп после запятой\n    2 - Цвет числа определяется по границам \n\n- Границы для цветов <30, <50, <60, >60",
          "Style bitmask: 1 shows one decimal place, 2 colors values by thresholds (<30, <50, <60, >60)."
        ]
      ],
      [
        [
          "tempAcc_icon",
          "tempAcc_icon"
        ],
        [
          "Иконка для временной точности LG",
          "Temporary LG accuracy icon"
        ]
      ],
      [
        [
          "VoteMessageWorld",
          "VoteMessageWorld"
        ],
        [
          "Строка голосования.",
          "Vote message"
        ],
        [
          "- `style 2` — `Press ESC to vote (24s)` в BE New Menu, `Vote in progress (24s)` в классическом меню.\n- `text \"Your text\"` и `image \"icons/your_icon.tga\"` заменяют стандартную строку. Если заданы оба параметра, текст выводится поверх изображения.",
          "Style 2 shows “Press ESC to vote (24s)” in BE New Menu and “Vote in progress (24s)” in the classic menu. Override with `text \"Your text\"` or `image \"icons/your_icon.tga\"`. Text overlays the image when both are set."
        ]
      ],
      [
        [
          "WeaponList",
          "WeaponList"
        ],
        [
          "Список доступного оружия.",
          "Available weapons"
        ],
        [
          "- Список оружия. Командой `Rect` указывается размер иконки одного оружия. Размер текстового поля определяется автоматически исходя из размера шрифта. \n- Для выбора типа списка (левый/правый/горизонтальный) используется команда `TextAlign`.\n- Для изменения цвета выбранного оружия используйте `color2`",
          "Rect sets one weapon icon’s size. Font size determines text space. TextAlign selects left, right or horizontal layout. color2 highlights the selected weapon."
        ]
      ],
      [
        [
          "RewardIcons",
          "RewardIcons"
        ],
        [
          "Изображение полученной медали.",
          "Medal icon"
        ]
      ],
      [
        [
          "RewardNumbers",
          "RewardNumbers"
        ],
        [
          "Счетчик полученных медалей.",
          "Medal count"
        ]
      ],
      [
        [
          "PostDecorate",
          "PostDecorate"
        ],
        [
          "Отрисовка разделителей и т.п.",
          "Dividers and decorations"
        ]
      ],
      [
        [
          "WarmupInfo",
          "WarmupInfo"
        ],
        [
          "Обратный отсчет/\"waiting for players\".",
          "Countdown or waiting for players"
        ]
      ],
      [
        [
          "GameType",
          "GameType"
        ],
        [
          "Режим игры(только во время warmup).",
          "Game mode during warmup"
        ]
      ],
      [
        [
          "Location",
          "Location"
        ],
        [
          "Сообщение с названием локации при ее изменении.",
          "Location name on change"
        ]
      ],
      [
        [
          "CurrentWeaponStats",
          "CurrentWeaponStats"
        ],
        [
          "Точность для оружия (cg_shud_currentWeapons)",
          "Weapon accuracy (cg_shud_currentWeapons)"
        ],
        [
          "**WeaponStats_## и CurrentWeaponStats**\n- Style 1 — Дробное число с одним знаком после запятой",
          "**WeaponStats_## and CurrentWeaponStats**\nStyle 1 shows one decimal place."
        ]
      ],
      [
        [
          "CurrentWeaponStats_icon",
          "CurrentWeaponStats_icon"
        ],
        [
          "Иконка для точности оружия",
          "Weapon accuracy icon"
        ]
      ],
      [
        [
          "weaponStats_##",
          "weaponStats_##"
        ],
        [
          "Точности для выбранного оружия (MG,SG,GL,RL,LG,PG,RG)",
          "Selected weapon accuracy (MG, SG, GL, RL, LG, PG, RG)"
        ]
      ],
      [
        [
          "weaponStats_##_icon",
          "weaponStats_##_icon"
        ],
        [
          "Иконка для точности выбранного оружия",
          "Selected weapon accuracy icon"
        ]
      ],
      [
        [
          "playerStats_DG",
          "playerStats_DG"
        ],
        [
          "Количество нанесённого урона",
          "Damage dealt"
        ]
      ],
      [
        [
          "playerStats_DR",
          "playerStats_DR"
        ],
        [
          "Количество полученного урона",
          "Damage received"
        ]
      ],
      [
        [
          "playerStats_DG_icon",
          "playerStats_DG_icon"
        ],
        [
          "Иконка для количества нанесённого урона",
          "Damage dealt icon"
        ]
      ],
      [
        [
          "playerStats_DR_icon",
          "playerStats_DR_icon"
        ],
        [
          "Иконка для количества полученного урона",
          "Damage received icon"
        ]
      ],
      [
        [
          "playerStats_damageRatio",
          "playerStats_damageRatio"
        ],
        [
          "Коэффициент урона",
          "Damage ratio"
        ],
        [
          "- Битовая маска для `Style`\n    1 - Выводит процент вместо коэфициента (Коэфициент * 100)\n    2 - Цвет числа определяется по границам",
          "Style bitmask: 1 shows a percentage (ratio × 100), 2 colors the number by thresholds."
        ]
      ],
      [
        [
          "player_name",
          "player_name"
        ],
        [
          "Имя игрока",
          "Player name"
        ]
      ],
      [
        [
          "recordingdemo",
          "recordingdemo"
        ],
        [
          "Индикатор записи демо (REC).",
          "Demo recording indicator (REC)"
        ],
        [
          "- Style 1 - мигающий режим (элемент периодически скрывается/показывается).\n- Можно задать своё изображение через `image \"image/shader path\"`.\n- Можно задать текст через `text \"text\"`.",
          "Style 1 blinks. Customize with `image \"image/shader path\"` or `text \"text\"`."
        ]
      ],
      [
        [
          "roundwarmup_text",
          "roundwarmup_text"
        ],
        [
          "Текст разминки раунда",
          "Round warmup text"
        ]
      ],
      [
        [
          "roundwarmup_time",
          "roundwarmup_time"
        ],
        [
          "Таймер до начала раунда",
          "Round countdown"
        ],
        [
          "- Style 1 - вывод времени без 'sec'\n- Style 2 - цвет времени изменяется по мере приближения к 0",
          "Style 1 hides “sec”. Style 2 changes color as the countdown approaches zero."
        ]
      ],
      [
        [
          "roundwarmup_fight",
          "roundwarmup_fight"
        ],
        [
          "Начало раунда",
          "Round start"
        ],
        [
          "**roundwarmup_fight roundwarmup_text**\n- Есть возможность задать свой текст через { text \"Your text\"; }",
          "**roundwarmup_fight roundwarmup_text**\nSet custom text with `{ text \"Your text\"; }`."
        ]
      ],
      [
        [
          "laststanding",
          "laststanding"
        ],
        [
          "Последний живой в команде",
          "Last teammate alive"
        ],
        [
          "- Текст по умолчанию: `The Last Standing`. Свой текст/картинка — `text` / `image` (как у roundwarmup_*).\n- `time` — длительность показа в мс; без `time` — пока условие активно.\n- `style 1` — звук `sound/feedback/laststanding.wav` при появлении.",
          "Defaults to “The Last Standing”. Customize with text or image. time sets duration in milliseconds, otherwise shown while active. Style 1 plays sound/feedback/laststanding.wav on appearance."
        ]
      ],
      [
        [
          "thaw_own",
          "thaw_own"
        ],
        [
          "Свой % разморозки, пока заморожен",
          "Your thaw progress while frozen"
        ],
        [
          "**thaw_own / thaw_freezing**\n- Только на OSP2-BE серверах.\n- `text` / `image` — как у laststanding.\n- `style 1` (`thaw_own`) — только разморозка союзником (скрыть авто).",
          "**thaw_own / thaw_freezing**\nOSP2-BE servers only. Use text and image as for laststanding. Style 1 on thaw_own hides automatic thawing and shows teammate thawing only."
        ]
      ],
      [
        [
          "thaw_freezing",
          "thaw_freezing"
        ],
        [
          "% разморозки другого",
          "Another player’s thaw progress"
        ]
      ],
      [
        [
          "thaw_own_bar",
          "thaw_own_bar"
        ],
        [
          "Полоска своего % разморозки",
          "Your thaw progress bar"
        ],
        [
          "**thaw_own_bar / thaw_freezing_bar**\n- Только на OSP2-BE серверах. Параметры — как у StatusBar_*Bar.\n- `style 1` — только ally-thaw (own); `2` — doublebar overlay; `3` — оба.\n- `visflags showempty` — пустой bar при 0% (для `thaw_freezing_bar`).",
          "**thaw_own_bar / thaw_freezing_bar**\nOSP2-BE servers only. Uses StatusBar_*Bar parameters. Style 1 shows teammate thawing only (own), 2 overlays double bars, 3 combines both. visflags showempty displays an empty thaw_freezing_bar at 0%."
        ]
      ],
      [
        [
          "thaw_freezing_bar",
          "thaw_freezing_bar"
        ],
        [
          "Полоска % разморозки другого",
          "Another player’s thaw progress bar"
        ]
      ]
    ]
  ],
  [
    "commands",
    [
      "Команды",
      "Commands"
    ],
    [
      [
        [
          "AlignH  L/C/R",
          "AlignH  L/C/R"
        ],
        [
          "Выравнивание по горизонтали лево/центр/право",
          "Horizontal alignment (left, center, right)"
        ]
      ],
      [
        [
          "AlignV  T/C/B",
          "AlignV  T/C/B"
        ],
        [
          "Выравнивание по вертикали верх/центр/низ",
          "Vertical alignment (top, center, bottom)"
        ]
      ],
      [
        [
          "BgColor  r g b a",
          "BgColor  r g b a"
        ],
        [
          "Цвет фона.",
          "Background color"
        ]
      ],
      [
        [
          "BgColor2  r g b a",
          "BgColor2  r g b a"
        ],
        [
          "Второстепенный цвет фона.",
          "Secondary background color"
        ]
      ],
      [
        [
          "Border  L T R B",
          "Border  L T R B"
        ],
        [
          "Толщина рамка. По порядку - Лево, верх, право, низ",
          "Border thickness (left, top, right, bottom)"
        ]
      ],
      [
        [
          "BorderColor  R G B A",
          "BorderColor  R G B A"
        ],
        [
          "Цвет рамки",
          "Border color"
        ]
      ],
      [
        [
          "BorderColor2  R G B A",
          "BorderColor2  R G B A"
        ],
        [
          "Второстепенный цвет рамки",
          "Secondary border color"
        ]
      ],
      [
        [
          "Color  r g b a",
          "Color  r g b a"
        ],
        [
          "Базовый цвет.",
          "Primary color"
        ],
        [
          "- При color \"E\" или \"T\" - `color2` регулирует прозрачность (color2 0 0 0 1) где 1 - прозрачность.",
          "With color \"E\" or \"T\", color2 controls opacity via its fourth component, e.g. `color2 0 0 0 1`."
        ]
      ],
      [
        [
          "Color2  r g b a",
          "Color2  r g b a"
        ],
        [
          "Второстепенный цвет.",
          "Secondary color"
        ]
      ],
      [
        [
          "Color  T",
          "Color  T"
        ],
        [
          "Цвет команды. Так же поддерживается bgcolor и bordercolor",
          "Team color, also supported by bgcolor and bordercolor"
        ]
      ],
      [
        [
          "Color  E",
          "Color  E"
        ],
        [
          "Цвет вражеской команды. Так же поддерживается",
          "Enemy team color"
        ]
      ],
      [
        [
          "Direction  L/R/T/B",
          "Direction  L/R/T/B"
        ],
        [
          "Направление: лево->право/право->лево/верх->низ/низ->верх.",
          "Direction (from left, right, top or bottom)"
        ]
      ],
      [
        [
          "Doublebar",
          "Doublebar"
        ],
        [
          "Двойная полоска здоровья/брони/патронов.",
          "Double health, armor or ammo bar"
        ]
      ],
      [
        [
          "Fade  r g b a",
          "Fade  r g b a"
        ],
        [
          "Затухание к этому цвету.",
          "Fade to this color"
        ]
      ],
      [
        [
          "Fadedelay  milliseconds",
          "Fadedelay  milliseconds"
        ],
        [
          "Скорость затухания.",
          "Fade speed"
        ]
      ],
      [
        [
          "Fill",
          "Fill"
        ],
        [
          "Заливка цветом BgColor.",
          "Fill with BgColor"
        ]
      ],
      [
        [
          "Font  name или число",
          "Font  name or number"
        ],
        [
          "Название шрифта или индекс шрифта (0-18).",
          "Font name or index (0–18)"
        ],
        [
          "Доступные шрифты:\n\n- id\n- idblock\n- sansman\n- cpma\n- m1rage\n- elite_emoji\n- diablo\n- eternal\n- qlnumbers\n- elite\n- elitebigchars\n- eliteeternal\n- bigcharseliteeternal\n- elitestoropia\n- bigcharselitestoropia\n- bigcharseliteorbitron\n- eliteorbitron\n- q4stroggnumbers\n- q4marinenumbers",
          "Available fonts: id, idblock, sansman, cpma, m1rage, elite_emoji, diablo, eternal, qlnumbers, elite, elitebigchars, eliteeternal, bigcharseliteeternal, elitestoropia, bigcharselitestoropia, bigcharseliteorbitron, eliteorbitron, q4stroggnumbers, q4marinenumbers."
        ]
      ],
      [
        [
          "FontSize  w h",
          "FontSize  w h"
        ],
        [
          "Размер шрифта ширина и высота.",
          "Font width and height"
        ]
      ],
      [
        [
          "Image  string",
          "Image  string"
        ],
        [
          "Путь к шейдеру или картинке.",
          "Shader or image path"
        ]
      ],
      [
        [
          "Image2  string",
          "Image2  string"
        ],
        [
          "Путь к шейдеру или картинке для второго слоя.",
          "Second layer shader or image path"
        ]
      ],
      [
        [
          "imageAlignh  L/C/R",
          "imageAlignh  L/C/R"
        ],
        [
          "Выравнивание изображения по горизонтали.",
          "Horizontal image alignment"
        ]
      ],
      [
        [
          "imageAlignv  T/C/B",
          "imageAlignv  T/C/B"
        ],
        [
          "Выравнивание изображения по вертикали.",
          "Vertical image alignment"
        ]
      ],
      [
        [
          "MaxChars  n",
          "MaxChars  n"
        ],
        [
          "Ограничить текст n видимыми символами (цвет. коды не в счёт).",
          "Limit to n visible characters, excluding color codes"
        ],
        [
          "- Элементы `player_name`, `AttackerName`, `FollowMessage`, `FragMessage`, `Name_OWN`, `Name_NME`, `TargetName` обрезают текст по ширине `rect` в пикселях (как `Obituary`), если ширина больше 0. При ширине 0 текст не обрезается.\n- `maxchars n` дополнительно ограничивает текст n видимыми символами; цветовые коды `^X` не считаются. Если заданы и ширина, и `maxchars`, срабатывает более строгое ограничение.\n- У `FollowMessage` и `FragMessage` ограничение действует на всю строку целиком.\n- Пример: `TargetName { rect 320 284 80 12; alignh C; maxchars 12; }`",
          "player_name, AttackerName, FollowMessage, FragMessage, Name_OWN, Name_NME and TargetName clip to rect width in pixels like Obituary. Zero disables width clipping. maxchars n limits visible characters, ignoring ^X color codes. The stricter limit wins. FollowMessage and FragMessage apply it to the whole line. Example: `TargetName { rect 320 284 80 12; alignh C; maxchars 12; }`"
        ]
      ],
      [
        [
          "Monospace",
          "Monospace"
        ],
        [
          "Использовать моноширинную печать.",
          "Use fixed-width text"
        ]
      ],
      [
        [
          "Rect  x y w h",
          "Rect  x y w h"
        ],
        [
          "Координаты и размер элемента.",
          "Position and size"
        ]
      ],
      [
        [
          "Text  string",
          "Text  string"
        ],
        [
          "Текстовая строка.",
          "Text string"
        ],
        [
          "- `text \"...\"` — кастомная строка (PreDecorate/PostDecorate и другие элементы с `text`).\n- `^cT` / `^cE` — цвет своей / вражеской команды (только для значения `text \"...\"`).\n- Пример: `text \"^cE ENEMY ^cT TEAM\";`",
          "Use text on PreDecorate, PostDecorate and other supported elements. Inside text strings only, ^cT uses your team color and ^cE the enemy color. Example: `text \"^cE ENEMY ^cT TEAM\";`"
        ]
      ],
      [
        [
          "textalign  L/C/R",
          "textalign  L/C/R"
        ],
        [
          "Выравнивание текста лево/центр/право.",
          "Text alignment (left, center, right)"
        ]
      ],
      [
        [
          "textstyle  flags",
          "textstyle  flags"
        ],
        [
          "Флаги текста. 1 - без тени.",
          "Text flags (1 disables shadows)"
        ]
      ],
      [
        [
          "Time  milliseconds",
          "Time  milliseconds"
        ],
        [
          "Время отображения на экране.",
          "Display duration"
        ]
      ],
      [
        [
          "Style  flags",
          "Style  flags"
        ],
        [
          "Стиль элемента - цифра",
          "Numeric element style"
        ]
      ],
      [
        [
          "VisFlags  string",
          "VisFlags  string"
        ],
        [
          "Изменить дефолтные настройки видимости",
          "Adjust default visibility"
        ]
      ]
    ]
  ],
  [
    "flags",
    [
      "Видимость",
      "Visibility"
    ],
    [
      [
        [
          "VisFlags",
          "VisFlags"
        ],
        [
          "Команда `visflags` дополняет стандартные условия видимости элемента. Префикс `!` меняет условие на противоположное.\n\nЧтобы задать несколько условий, перечислите флаги через пробел после `visflags`. В конце строки поставьте `;`.\n\n- `visflags teamonly key1show;` — элемент виден только в командном режиме, пока зажата клавиша, назначенная на `+shudkey1`.\n- `visflags machinegun rocket lightning;` — элемент виден, когда выбрано любое из трёх оружий: пулемёт, ракетница или молния.",
          "`visflags` adds conditions to the element’s default visibility settings. Prefix a flag with `!` to reverse its condition.\n\nTo combine conditions, separate the flags with spaces after `visflags`. End the line with `;`.\n\n- `visflags teamonly key1show;` — show the element only in team modes while the key bound to `+shudkey1` is held down.\n- `visflags machinegun rocket lightning;` — show the element when the Machinegun, Rocket Launcher or Lightning Gun is selected."
        ]
      ],
      [
        [
          "Доступные флаги",
          "Available flags"
        ],
        [
          "- im - видно в режиме intermission\n- teamonly - видно только в командных режимах\n- spectator - видно в режиме спектатора\n- dead - видно если игрок мертв\n- killcam - видно при просмотре killcam. Включено по умолчанию у fragmessage, followmessage, gametime, targetname, name_own, name_nme, player_name, attackername, rewardicons, rewardnumbers; убрать - !killcam\n- warmup - видно во время разминки (warmup)\n- promode - видно при CPM-физике (OSDF CPM, OSP Promode, CPMA Promode)\n- console - видно только при открытой консоли, !console - скрывать при открытой консоли\n- menu - видно только при открытом меню, !menu - скрывать при открытом меню (ESC)\n- newMenu - видно при включённом BE New Menu, !newMenu - при классическом меню\n- enterchat - видно когда открыт /enterchat\n- showchat - видно когда открыт +showchat (история чата)\n- printui - видно когда на экране есть активный PrintUI\n- bestats - видно когда на экране отображается окно BEStats (+wstats / autoaction)\n- demohide - скрывать в режиме просмотра демо\n- scoreshide - скрывать в режиме просмотра счета\n- key1show - скрывать если не нажата кнопка +shudkey1\n- key2show - скрывать если не нажата кнопка +shudkey2\n- key3show - скрывать если не нажата кнопка +shudkey3\n- key4show - скрывать если не нажата кнопка +shudkey4\n- key5show - скрывать если не нажата кнопка +shudkey5\n- key6show - скрывать если не нажата кнопка +shudkey6\n- key7show - скрывать если не нажата кнопка +shudkey7\n- key8show - скрывать если не нажата кнопка +shudkey8\n- showempty - показывать пустые значения `для  элементов: weapon/player stats, tempAcc, Score_NME, StatusBar_ArmorCount, StatusBar_ArmorIcon, thaw_freezing_bar`. Для `StatusBar_ArmorIcon` белый цвет = нет типа брони.\n- gt_ffa - скрывать при режиме игры каждый сам за себя (Free for all)\n- gt_tourney -  скрывать при турнирном режиме игры (дуэли)\n- gt_tdm -  скрывать при командном режиме игры. Только team death match\n- gt_ctf - скрывать при режиме игры \"Захват флага\"\n- gt_freezetag - скрывать при режиме игры \"Freezetag/Unfreeze\"\n- gt_clanarena - скрывать при режиме игры \"Clan Arena\"\n- gauntlet - видно только когда активно оружие Gauntlet\n- machinegun - видно только когда активно оружие Machinegun\n- shotgun - видно только когда активно оружие Shotgun\n- grenade - видно только когда активно оружие Grenade Launcher\n- rocket - видно только когда активно оружие Rocket Launcher\n- lightning - видно только когда активно оружие Lightning Gun\n- railgun - видно только когда активно оружие Railgun\n- plasma - видно только когда активно оружие Plasmagun\n- bfg - видно только когда активно оружие BFG\n- lowhp - показывать когда мало здоровья (cg_healthLow)\n- style1 - style4 - видно только при совпадении с cg_shudStyle (1-4). Не занимают биты остальных флагов.",
          "- im — intermission\n- teamonly — team modes only\n- spectator — spectating\n- dead — while dead\n- killcam — during killcam. Enabled by default for fragmessage, followmessage, gametime, targetname, name_own, name_nme, player_name, attackername, rewardicons and rewardnumbers. Disable with !killcam.\n- warmup — during warmup\n- promode — CPM physics (OSDF CPM, OSP Promode, CPMA Promode)\n- console / menu — only while the console or ESC menu is open. !console / !menu hide it then.\n- newMenu — BE New Menu. !newMenu selects the classic menu.\n- enterchat — /enterchat open\n- showchat — +showchat history open\n- printui — active PrintUI\n- bestats — BEStats visible (+wstats / autoaction)\n- demohide / scoreshide — hide during demo playback or while viewing scores respectively\n- key1show through key8show — require the matching +shudkey1 through +shudkey8\n- showempty — show empty weapon/player stats, tempAcc, Score_NME, StatusBar_ArmorCount, StatusBar_ArmorIcon and thaw_freezing_bar. A white armor icon indicates no armor type.\n- gt_ffa, gt_tourney, gt_tdm, gt_ctf, gt_freezetag, gt_clanarena — hide in the corresponding game mode (including Unfreeze for gt_freezetag)\n- gauntlet, machinegun, shotgun, grenade, rocket, lightning, railgun, plasma, bfg — only with the corresponding weapon active\n- lowhp — low health (cg_healthLow)\n- style1 through style4 — match cg_shudStyle 1–4 without using other flag bits."
        ]
      ]
    ]
  ]
];
