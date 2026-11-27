(window.TRIP_DAYS ||= []).push({
  title: '12/6', subtitle: '分頭行動', groups: [
    { title: '環球影城組', items: [
      { time: '05:40', highlight: '出門', notes: [
        { icon: '🚈', badge: '大阪環狀線', route: '天王寺→ 西九條' },
        {
          icon: '🚈', badge: 'JR夢咲線', badgeColor: 'blue',
          route: '西九條→ 環球影城', followUp: { bold: '車費約 ¥240' }
        }
      ] },
      {
        time: '08:00', highlight: '入園',
        notes: ['表定時間是09:00，但有機會提早30分鐘~1小時進場'],
        photosBelowHeading: true, photoMode: 'overlay', photos: [
          { src: './assets/1206-usj-1.png', alt: '日本環球影城入口地球儀' },
          { src: './assets/1206-usj-2.png', alt: '超級任天堂世界園區' },
          { src: './assets/1206-usj-3.png', alt: '哈利波特園區的霍格華茲城堡' }
        ]
      },
      { time: '22:00', highlight: '閉園', notes: [
        '有體力就玩到最後，累就提早回家',
        { icon: '🚈', badge: 'JR夢咲線', badgeColor: 'blue', route: '環球影城→ 西九條' },
        {
          icon: '🚈', badge: '大阪環狀線',
          route: '西九條→ 天王寺', followUp: { bold: '車費約 ¥240' }
        }
      ] }
    ], reminders: [
      { prefix: '請下載 ', text: '環球影城APP', href: 'https://apps.apple.com/cn/app/%E3%83%A6%E3%83%8B%E3%83%90%E3%83%BC%E3%82%B5%E3%83%AB-%E3%82%B9%E3%82%BF%E3%82%B8%E3%82%AA-%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%85%AC%E5%BC%8F%E3%82%A2%E3%83%97%E3%83%AA/id532097000' },
      '門票、快速通關 請點群組記事本',
      { prefix: '看快速通關時間 ', text: '請點', dialog: { title: '快速通關時間', items: [
        { time: '13:40-14:40', text: '超級任天堂世界入園' },
        { time: '13:40-14:10', text: '庫巴的挑戰' },
        { time: '14:10-14:40', text: '咚奇剛的瘋狂礦車' },
        { time: '17:40-18:10', text: '小小兵 成為大壞蛋之路' },
        { time: '(任選時段)', text: '哈利波特禁忌之旅' },
        { time: '(任選時段)', text: '飛天翼龍' }
      ] } },
      '會待到晚上請注意保暖'
    ] },
    { title: '自由活動組', items: [] }
  ]
});
