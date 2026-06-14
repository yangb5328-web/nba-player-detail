window.playersData = [
  {
    id: 'lebron',
    name: '勒布朗·詹姆斯',
    team: '洛杉矶湖人',
    position: '前锋',
    points: 28.7,
    rebounds: 8.3,
    assists: 7.1,
    steals: 1.2,
    blocks: 0.7,
    fgp: '52.3%',
    description: '勒布朗·詹姆斯是NBA传奇球员，拥有卓越的攻防表现和领导力，本赛季继续稳定输出。'
  },
  {
    id: 'jokic',
    name: '尼古拉·约基奇',
    team: '丹佛掘金',
    position: '中锋',
    points: 27.5,
    rebounds: 12.1,
    assists: 9.8,
    steals: 1.5,
    blocks: 0.8,
    fgp: '57.1%',
    description: '约基奇是全能中锋代表，进攻组织与篮板控制兼备，本赛季继续冲击MVP。'
  },
  {
    id: 'giannis',
    name: '扬尼斯·阿德托昆博',
    team: '密尔沃基雄鹿',
    position: '前锋',
    points: 29.2,
    rebounds: 11.5,
    assists: 6.0,
    steals: 1.1,
    blocks: 1.3,
    fgp: '56.8%',
    description: '字母哥凭借强力内线进攻和防守覆盖，让雄鹿成为季后赛热门。'
  },
  {
    id: 'lillard',
    name: '达米安·利拉德',
    team: '波特兰开拓者',
    position: '后卫',
    points: 26.1,
    rebounds: 4.2,
    assists: 8.7,
    steals: 0.9,
    blocks: 0.2,
    fgp: '45.0%',
    description: '利拉德是顶级得分后卫，外线射程远，关键时刻具备终结比赛能力。'
  },
  {
    id: 'booker',
    name: '德文·布克',
    team: '菲尼克斯太阳',
    position: '后卫',
    points: 25.9,
    rebounds: 4.3,
    assists: 6.4,
    steals: 1.0,
    blocks: 0.3,
    fgp: '48.7%',
    description: '布克具备高效得分和稳定组织能力，是太阳后场核心之一。'
  },
  {
    id: 'tatum',
    name: '杰森·塔图姆',
    team: '波士顿凯尔特人',
    position: '前锋',
    points: 26.5,
    rebounds: 8.9,
    assists: 4.2,
    steals: 1.3,
    blocks: 0.7,
    fgp: '49.5%',
    description: '塔图姆是凯尔特人的得分发动机，关键时刻常常挺身而出。'
  },
  {
    id: 'durant',
    name: '凯文·杜兰特',
    team: '菲尼克斯太阳',
    position: '前锋',
    points: 27.8,
    rebounds: 7.6,
    assists: 5.1,
    steals: 0.9,
    blocks: 1.0,
    fgp: '51.9%',
    description: '杜兰特依旧是进攻端顶级武器，擅长高效中远距离得分。'
  },
  {
    id: 'bookerB',
    name: '卢卡·东契奇',
    team: '达拉斯独行侠',
    position: '后卫',
    points: 28.1,
    rebounds: 9.2,
    assists: 8.9,
    steals: 1.2,
    blocks: 0.5,
    fgp: '48.2%',
    description: '东契奇作为全能后卫，场均得分、篮板和助攻表现非常全面。'
  },
  {
    id: 'antetokounmpo',
    name: '凯里·欧文',
    team: '达拉斯独行侠',
    position: '后卫',
    points: 24.7,
    rebounds: 4.4,
    assists: 5.9,
    steals: 1.0,
    blocks: 0.2,
    fgp: '47.1%',
    description: '欧文拥有顶级控球和终结能力，是关键进攻选择。'
  },
  {
    id: 'curry',
    name: '斯蒂芬·库里',
    team: '金州勇士',
    position: '后卫',
    points: 25.2,
    rebounds: 5.0,
    assists: 6.6,
    steals: 1.3,
    blocks: 0.2,
    fgp: '47.8%',
    description: '库里是NBA最危险的射手之一，三分杀伤力依然无可匹敌。'
  }
];

function renderTable() {
  const tbody = document.querySelector('#player-table tbody');
  tbody.innerHTML = '';
  window.playersData.forEach((player, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td><a class="player-link" href="player.html?id=${player.id}">${player.name}</a></td>
      <td>${player.team}</td>
      <td>${player.points}</td>
      <td>${player.rebounds}</td>
      <td>${player.assists}</td>
    `;
    tr.addEventListener('click', event => {
      if (event.target.tagName.toLowerCase() !== 'a') {
        window.location.href = `player.html?id=${player.id}`;
      }
    });
    tbody.appendChild(tr);
  });
}

window.addEventListener('load', () => {
  if (document.querySelector('#player-table')) {
    renderTable();
  }
});
