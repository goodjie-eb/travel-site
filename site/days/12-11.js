(window.TRIP_DAYS ||= []).push({
  title: '12/11', subtitle: '嵐山一日遊', items: [
    { time: '08:15', highlight: '出門', notes: [
      {
        icon: '🚌', line: '四条西洞院→二條站前',
        details: ['(46號、55號)', { bold: '車費約 ¥230', suffix: ' (15分鐘)' }]
      },
      {
        icon: '🚈', line: '搭 ', badge: '山陰本線', badgeColor: 'purple', badgeSuffix: ' 普通車',
        details: [
          'JR二條→ JR龜岡',
          { bold: '車費約 ¥320', suffix: ' (25分鐘)' },
          '08:32→ 09:01',
          '08:45→ 09:08',
          '08:57→ 09:21'
        ]
      },
      { icon: '🚶', line: '到 保津川乘船處 2F報到' },
      { photoLabel: '保津川乘船處', photos: [
        { src: './assets/1211-boat-dock.png', alt: '保津川乘船處外觀與二樓報到標示' }
      ] },
      '📍 可以帶零食、飲料上船',
      '📍 出發前一定要上廁所！'
    ] },
    { time: '10:00', highlight: '保津川遊船', notes: [
      '約1個半~2小時',
      '尾段有uber船，只收現金',
      '📍 以防萬一 帶個鞋套',
      '📍 戴帽子、注意保暖'
    ], photoMode: 'overlay', photos: [
      { src: './assets/1211-boat-1.png', alt: '從保津川遊船望向山谷與橋梁' },
      { src: './assets/1211-boat-2.png', alt: '船夫划船經過保津川的紅葉河岸' },
      { src: './assets/1211-boat-3.png', alt: '保津川上販售點心和飲料的小船' }
    ] },
    { time: '12:00', highlight: '下船  逛嵐山' },
    { time: '16:00', highlight: '搭小火車', notes: [
      { icon: '🚂', badge: '嵯峨野15號', badgeColor: 'black', details: [
        { emphasis: '16:02', suffix: ' 嵯峨→ 16:25 龜岡' },
        '富貴5號車廂  靠窗位'
      ] }
    ] },
    { time: '16:30', highlight: '到站、準備回程', notes: [
      { icon: '🚶', line: '約10分鐘' },
      '可在馬堀站附近晚餐',
      '或搭回去二條站',
      {
        icon: '🚈', line: '搭 ', badge: '山陰本線', badgeColor: 'purple', badgeSuffix: ' 普通車',
        details: ['JR馬堀→ JR二條', { bold: '車費約 ¥240', suffix: ' (20分鐘)' }]
      }
    ] }
  ]
});
