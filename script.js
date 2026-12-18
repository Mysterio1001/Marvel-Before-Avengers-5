const characters = [
  {
    universe: "spider",
    universeName: "蜘蛛人宇宙",
    universeCode: "SPIDER-VERSE",
    team: "蜘蛛人系列",
    name: "蜘蛛人",
    identity: "彼得・帕克",
    english: "Spider-Man",
    actor: "Tobey Maguire",
    image: "tobey-maguire.jpg",
    facts: ["陶比・麥奎爾演出的經典蜘蛛人。", "以蜘蛛能力守護紐約，陪伴許多人度過童年。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "金鋼狼",
    identity: "羅根",
    english: "Wolverine",
    actor: "Hugh Jackman",
    image: "hugh-jackman.jpg",
    facts: ["黃色戰服與亞德曼金屬骨骼。", "雙拳可伸出堅硬長爪，擁有強大的自癒能力。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "死侍",
    identity: "韋德・威爾森",
    english: "Deadpool",
    actor: "Ryan Reynolds",
    image: "ryan-reynolds.jpg",
    facts: ["穿著紅色緊身衣，嘴上總是停不下來。", "使用兩把武士刀，超級治癒能力讓其變成不死之身。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "獨眼龍",
    identity: "史考特・桑默斯",
    english: "Cyclops",
    actor: "James Marsden",
    image: "james-marsden.jpg",
    facts: ["以長條型眼鏡控制強力的光束。", "X 戰警隊長，擅長帶領隊友作戰。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "金牌手",
    identity: "雷米・勒博",
    english: "Gambit",
    actor: "Channing Tatum",
    image: "channing-tatum.jpg",
    facts: ["擅長使用撲克牌與魔法棍戰鬥。", "能為物件注入能量，讓它們爆發出強大威力。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "萬磁王",
    identity: "艾瑞克・藍歇爾",
    english: "Magneto",
    actor: "Ian McKellen",
    image: "ian-mckellen.jpg",
    facts: ["戴著金屬頭盔、留著長髮的變種人領袖。", "可以操縱磁力，是最強大的變種人之一。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "X 教授",
    identity: "查爾斯・賽維爾",
    english: "Professor X",
    actor: "Patrick Stewart",
    image: "patrick-stewart.jpg",
    facts: ["坐在輪椅上的光頭教授，X 戰警創辦人。", "強大的心靈能力可以讀心、控制行動並發動腦波攻擊。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "野獸",
    identity: "漢克・麥考伊",
    english: "Beast",
    actor: "Nicholas Hoult",
    image: "nicholas-hoult.jpg",
    facts: ["藍色毛髮與強壯身軀，擁有驚人的力量。", "同時也是聰明的博士與科學家。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "魔形女",
    identity: "瑞雯・達克霍姆",
    english: "Mystique",
    actor: "Rebecca Romijn",
    image: "rebecca-romijn.jpg",
    facts: ["原本是藍色皮膚的女性變種人。", "可以改變外貌，變形成任何人的模樣。"],
  },
  {
    universe: "xmen",
    universeName: "X-Men 宇宙",
    universeCode: "EARTH-10005",
    team: "X 戰警",
    name: "藍惡魔",
    identity: "寇特・華格納",
    english: "Nightcrawler",
    actor: "Alan Cumming",
    image: "alan-cumming.jpg",
    facts: ["外型黑藍、身手敏捷的變種人。", "能以黑煙般的效果瞬間移動。"],
  },
  {
    universe: "fantastic",
    universeName: "驚奇 4 超人宇宙",
    universeCode: "EARTH-828",
    team: "驚奇 4 超人",
    name: "神奇先生",
    identity: "李德・理查斯",
    english: "Mister Fantastic",
    actor: "Pedro Pascal",
    image: "pedro-pascal.jpg",
    facts: ["身體可以像橡膠一樣伸展，是宇宙最聰明的人之一。", "驚奇 4 超人的隊長，也是隱形女的丈夫。"],
  },
  {
    universe: "fantastic",
    universeName: "驚奇 4 超人宇宙",
    universeCode: "EARTH-828",
    team: "驚奇 4 超人",
    name: "隱形女",
    identity: "蘇・史東",
    english: "Invisible Woman",
    actor: "Vanessa Kirby",
    image: "vanessa-kirby.jpg",
    facts: ["能隱形，也能創造強大的力場。", "驚奇 4 超人的核心成員，神奇先生的妻子。"],
  },
  {
    universe: "fantastic",
    universeName: "驚奇 4 超人宇宙",
    universeCode: "EARTH-828",
    team: "驚奇 4 超人",
    name: "火焰人",
    identity: "強尼・史東",
    english: "Human Torch",
    actor: "Joseph Quinn",
    image: "joseph-quinn.jpg",
    facts: ["可以讓全身燃燒，化身火焰。", "能在空中飛行，以火焰迎戰敵人。"],
  },
  {
    universe: "fantastic",
    universeName: "驚奇 4 超人宇宙",
    universeCode: "EARTH-828",
    team: "驚奇 4 超人",
    name: "石頭人",
    identity: "班・格林姆",
    english: "The Thing",
    actor: "Ebon Moss-Bachrach",
    image: "ebon-moss-bachrach.jpg",
    facts: ["身體化為岩石般堅硬的外型。", "驚人的力量讓他成為團隊可靠的前線戰力。"],
  },
  {
    universe: "fantastic",
    universeName: "驚奇 4 超人宇宙",
    universeCode: "EARTH-828",
    team: "驚奇 4 超人",
    name: "末日博士",
    identity: "維克多・馮・杜姆",
    english: "Doctor Doom",
    actor: "Robert Downey Jr.",
    image: "robert-downey-jr.jpg",
    facts: ["神奇先生的老同學，智力與科技實力都極為出眾。", "精通黑魔法，說話時常以第三人稱稱呼自己。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "新復仇者聯盟",
    name: "酷寒戰士",
    identity: "巴奇・巴恩斯",
    english: "Winter Soldier",
    actor: "Sebastian Stan",
    image: "sebastian-stan.jpg",
    facts: ["曾被九頭蛇改造，左臂是金屬手臂。", "美國隊長的老朋友，具備超級士兵體能。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "新復仇者聯盟",
    name: "黑寡婦",
    identity: "葉蓮娜・貝洛娃",
    english: "Black Widow",
    actor: "Florence Pugh",
    image: "florence-pugh.jpg",
    facts: ["承接黑寡婦之名，精通格鬥與間諜行動。", "新復仇者聯盟的隊長。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "新復仇者聯盟",
    name: "紅色衛兵",
    identity: "阿列克謝・肖斯塔科夫",
    english: "Red Guardian",
    actor: "David Harbour",
    image: "david-harbour.jpg",
    facts: ["常被稱作俄羅斯隊長，留著醒目的鬍子。", "接受蘇聯計畫改造，是具有超人類能力的戰士。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "新復仇者聯盟",
    name: "美國特工",
    identity: "約翰・沃克",
    english: "U.S. Agent",
    actor: "Wyatt Russell",
    image: "wyatt-russell.jpg",
    facts: ["美國政府打造的新一代超級士兵。", "曾以美國隊長的身分執行任務。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "新復仇者聯盟",
    name: "幽靈",
    identity: "艾娃・史塔爾",
    english: "Ghost",
    actor: "Hannah John-Kamen",
    image: "hannah-john-kamen.jpg",
    facts: ["能藉由震動分子改變相位。", "可以穿越牆壁與其他固體物件。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "新復仇者聯盟",
    name: "鮑伯／哨兵",
    identity: "鮑伯・雷諾斯",
    english: "Sentry",
    actor: "Lewis Pullman",
    image: "lewis-pullman.jpg",
    facts: ["看似不起眼，體內卻藏有極強大的力量。", "能飛行並擁有超速度、超力量，仍不敢輕易使用失控的能力。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "復仇者聯盟",
    name: "美國隊長 II",
    identity: "山姆・威爾森",
    english: "Captain America",
    actor: "Anthony Mackie",
    image: "anthony-mackie.jpg",
    facts: ["由獵鷹接任美國隊長，手持美國隊長的盾牌。", "背上的機械翅膀讓他能高速飛行。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "復仇者聯盟",
    name: "獵鷹 II",
    identity: "瓦昆・托雷斯",
    english: "Falcon",
    actor: "Danny Ramirez",
    image: "danny-ramirez.jpg",
    facts: ["接下山姆留下的獵鷹裝備。", "使用機械翅膀在空中戰鬥與支援隊友。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "復仇者聯盟",
    name: "蟻人",
    identity: "史考特・朗恩",
    english: "Ant-Man",
    actor: "Paul Rudd",
    image: "paul-rudd.jpg",
    facts: ["能改變身體大小，也能巨大化作戰。", "藉由皮姆粒子縮小後，可以進入原子尺度。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "復仇者聯盟",
    name: "尚氣",
    identity: "尚氣",
    english: "Shang-Chi",
    actor: "Simu Liu",
    image: "simu-liu.jpg",
    facts: ["精通功夫與近身格鬥。", "雙手持有力量強大的神器十環。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "復仇者聯盟",
    name: "雷神索爾",
    identity: "索爾・奧丁森",
    english: "Thor",
    actor: "Chris Hemsworth",
    image: "chris-hemsworth.jpg",
    facts: ["阿斯嘉王子，掌管雷霆的強大戰士。", "洛基的哥哥，能召喚雷電並駕馭。", "擁有雷神之鎚和暴風之斧兩把武器。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "瓦甘達",
    name: "黑豹 II",
    identity: "舒莉",
    english: "Black Panther",
    actor: "Letitia Wright",
    image: "letitia-wright.jpg",
    facts: ["原黑豹的妹妹，繼承黑豹之名。", "穿上黑豹戰衣，以智慧與科技守護瓦甘達。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "瓦甘達",
    name: "恩巴庫",
    identity: "瓦甘達國王",
    english: "M'Baku",
    actor: "Winston Duke",
    image: "winston-duke.jpg",
    facts: ["賈巴里部族領袖，以勇猛與力量聞名。", "成為瓦甘達的國王。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "塔洛坎・海底王國",
    name: "納摩",
    identity: "塔洛坎國王",
    english: "Namor",
    actor: "Tenoch Huerta Mejía",
    image: "tenoch-huerta.jpg",
    facts: ["手持三叉戟，能操縱水並統治海底王國。", "腳踝上的羽翼讓他能在空中飛行。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "少年復仇者",
    name: "蟻人 II",
    identity: "凱西・朗恩",
    english: "Stature",
    actor: "Kathryn Newton",
    image: "kathryn-newton.jpg",
    facts: ["蟻人的女兒，穿上戰衣加入英雄行列。", "繼承蟻人的大小變化能力。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "少年復仇者",
    name: "驚奇少女",
    identity: "卡瑪拉・克汗",
    english: "Ms. Marvel",
    actor: "Iman Vellani",
    image: "iman-vellani.jpg",
    facts: ["熱情的英雄迷，能以光能創造堅實構造。", "少年復仇者團隊的發起人。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "少年復仇者",
    name: "鷹眼 II",
    identity: "凱特・畢夏普",
    english: "Hawkeye",
    actor: "Hailee Steinfeld",
    image: "hailee-steinfeld.jpg",
    facts: ["出色的弓箭手，繼承鷹眼之名。", "以敏捷身手與精準射擊打擊敵人。"],
  },
  {
    universe: "travelers",
    universeName: "穿越者",
    universeCode: "TIME-TRAVELERS",
    team: "穿越者",
    name: "史蒂夫・羅傑斯",
    identity: "原美國隊長",
    english: "Steve Rogers",
    actor: "Chris Evans",
    image: "chris-evans.jpg",
    facts: ["完成無限寶石歸還任務後，決定留在過去。", "與卡特探員相愛並育有一子。"],
  },
  {
    universe: "travelers",
    universeName: "穿越者",
    universeCode: "TIME-TRAVELERS",
    team: "穿越者",
    name: "洛基",
    identity: "惡作劇之神・故事之神",
    english: "Loki",
    actor: "Tom Hiddleston",
    image: "tom-hiddleston.jpg",
    facts: ["帶著空間寶石逃離原時間線後，成為 TVA 員工。", "為讓多重宇宙自由發展，他以神力維繫所有分支，成為故事之神。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "其他角色",
    name: "莫比烏斯",
    identity: "時間變異管理局探員",
    english: "Mobius",
    actor: "Owen Wilson",
    image: "owen-wilson.jpg",
    facts: ["時間變異管理局 TVA 的探員。", "與洛基並肩行動，是洛基信任的好友。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "其他角色",
    name: "卡特探員",
    identity: "佩姬・卡特",
    english: "Agent Carter",
    actor: "Hayley Atwell",
    image: "peggy-carter.jpg",
    imageAlt: "海莉・艾特沃飾演的卡特探員，身穿綠色軍服。",
    imageSource: "https://en.wikipedia.org/wiki/Peggy_Carter_(Marvel_Cinematic_Universe)",
    imageSourceName: "Wikipedia",
    facts: ["與回到過去的美國隊長相愛並育有一子。"],
  },
  {
    universe: "earth616",
    universeName: "616 主宇宙",
    universeCode: "EARTH-616",
    team: "其他角色",
    name: "愛",
    identity: "弒神者之女",
    english: "Love",
    actor: "India Rose Hemsworth",
    image: "love.jpg",
    imageAlt: "《雷神索爾：愛與雷霆》中的愛。",
    imageSource: "https://www.themoviedb.org/movie/616037-thor-love-and-thunder/images/backdrops",
    imageSourceName: "TMDB",
    facts: ["弒神者之女。", "弒神者死後，成為雷神索爾的養女。"],
  },
  {
    universe: "fantastic",
    universeName: "驚奇 4 超人宇宙",
    universeCode: "EARTH-828",
    team: "其他角色",
    name: "福蘭克林",
    identity: "福蘭克林・理查斯",
    english: "Franklin Richards",
    actor: "Ada Scott",
    image: "franklin-richards.jpg",
    imageAlt: "《驚奇 4 超人：第一步》中的福蘭克林・理查斯。",
    imageSource: "https://www.themoviedb.org/movie/617126-the-fantastic-4-first-steps/images/backdrops",
    imageSourceName: "TMDB",
    facts: ["神奇先生和隱形女之子。", "擁有強大的宇宙超能力。"],
  },
];

const universeOrder = ["travelers", "spider", "xmen", "fantastic", "earth616"];
const universeNames = {
  travelers: "穿越者",
  spider: "蜘蛛人宇宙",
  xmen: "X-Men 宇宙",
  fantastic: "驚奇 4 超人宇宙",
  earth616: "616 主宇宙",
};

const list = document.querySelector("#character-list");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const clearFilters = document.querySelector("#clear-filters");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeUniverse = "all";

function createCharacterCard(character) {
  const card = document.createElement("article");
  card.className = "character-card";

  const portrait = document.createElement("div");
  portrait.className = "portrait";

  const imageFallback = document.createElement("span");
  imageFallback.className = "portrait-placeholder";
  imageFallback.setAttribute("aria-hidden", "true");
  imageFallback.textContent = character.name.slice(0, 1);

  const image = document.createElement("img");
  image.src = `public/images/${character.image}`;
  image.alt = character.imageAlt || `${character.name} 飾演者 ${character.actor}`;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => portrait.classList.add("is-missing"), { once: true });

  const imageTopline = document.createElement("div");
  imageTopline.className = "portrait-topline";
  imageTopline.innerHTML = `<span>${character.universeCode}</span><span class="portrait-spark" aria-hidden="true">✳</span>`;

  const imageCaption = document.createElement("div");
  imageCaption.className = "portrait-caption";
  const actorLabel = document.createElement("span");
  actorLabel.textContent = `由 ${character.actor} 飾演`;
  const sourceLink = document.createElement("a");
  sourceLink.href = character.imageSource || `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(character.actor)}&title=Special:MediaSearch&go=Go&type=image`;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.textContent = `${character.imageSourceName || "Wikimedia"} 來源 ↗`;
  sourceLink.setAttribute("aria-label", `${character.name} 的照片來源，於新分頁開啟`);
  imageCaption.append(actorLabel, sourceLink);

  portrait.append(imageFallback, image, imageTopline, imageCaption);

  const details = document.createElement("div");
  details.className = "card-details";

  const role = document.createElement("div");
  role.className = "card-role";
  role.textContent = `${character.english}  ·  ${character.identity}`;

  const title = document.createElement("h4");
  title.textContent = character.name;

  const team = document.createElement("p");
  team.className = "card-team";
  team.innerHTML = `<span class="team-dot" aria-hidden="true"></span>${character.team}`;

  const facts = document.createElement("ul");
  facts.className = "card-facts";
  for (const fact of character.facts) {
    const item = document.createElement("li");
    item.textContent = fact;
    facts.append(item);
  }

  details.append(role, title, team, facts);
  card.append(portrait, details);
  return card;
}

function createUniverseSection(universeId, entries) {
  const section = document.createElement("section");
  section.className = "universe-section";
  section.setAttribute("aria-labelledby", `heading-${universeId}`);

  const heading = document.createElement("div");
  heading.className = "universe-heading";
  const title = document.createElement("h3");
  title.id = `heading-${universeId}`;
  title.textContent = universeNames[universeId];
  const total = document.createElement("span");
  total.className = "universe-total";
  total.textContent = `${String(entries.length).padStart(2, "0")} 位角色`;
  heading.append(title, total);
  section.append(heading);

  const teams = new Map();
  for (const character of entries) {
    if (!teams.has(character.team)) teams.set(character.team, []);
    teams.get(character.team).push(character);
  }

  for (const [teamName, teamCharacters] of teams) {
    const group = document.createElement("div");
    group.className = "team-group";
    const teamHeading = document.createElement("h4");
    teamHeading.className = "team-heading";
    teamHeading.textContent = teamName;
    const grid = document.createElement("div");
    grid.className = "card-grid";
    for (const character of teamCharacters) grid.append(createCharacterCard(character));
    group.append(teamHeading, grid);
    section.append(group);
  }
  return section;
}

function renderCharacters() {
  const query = searchInput.value.trim().toLocaleLowerCase("zh-Hant");
  const matching = characters.filter((character) => {
    const matchesUniverse = activeUniverse === "all" || character.universe === activeUniverse;
    const searchableText = [
      character.name,
      character.identity,
      character.english,
      character.actor,
      character.team,
      character.universeName,
      ...character.facts,
    ].join(" ").toLocaleLowerCase("zh-Hant");
    return matchesUniverse && (!query || searchableText.includes(query));
  });

  list.replaceChildren();
  resultCount.textContent = `顯示 ${String(matching.length).padStart(2, "0")} 位角色`;
  emptyState.hidden = matching.length > 0;

  for (const universeId of universeOrder) {
    const entries = matching.filter((character) => character.universe === universeId);
    if (entries.length > 0) list.append(createUniverseSection(universeId, entries));
  }
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeUniverse = button.dataset.universe;
    for (const filterButton of filterButtons) {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    }
    renderCharacters();
  });
}

searchInput.addEventListener("input", renderCharacters);
clearFilters.addEventListener("click", () => {
  activeUniverse = "all";
  searchInput.value = "";
  for (const button of filterButtons) {
    const isActive = button.dataset.universe === "all";
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
  renderCharacters();
  searchInput.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    renderCharacters();
  }
});

renderCharacters();
