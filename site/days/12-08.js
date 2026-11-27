(window.TRIP_DAYS ||= []).push({
  title: '12/8', subtitle: '移動至京都', items: [
    { time: '10:00', highlight: '退房', notes: [
      '提早退，寄放行李',
      { icon: '🚶', line: '散步到 新世界(20分鐘)', details: ['(搭車差不多時間)'] }
    ] },
    { time: '10:30', highlight: '午餐', notes: [
      { text: '土手燒 Nonkiya（のんきや）', href: 'https://maps.app.goo.gl/NVbNKwAF22nD8M6x8' },
      '關東煮、味增牛筋',
      '立食、10個位子、只收現金',
      { photoLabel: '土手燒 Nonkiya（のんきや）', photoMode: 'overlay', photos: [
        { src: './assets/1208-nonkiya-1.png', alt: '味噌燉牛筋串' },
        { src: './assets/1208-nonkiya-2.png', alt: '關東煮的白蘿蔔與魚板' },
        { src: './assets/1208-nonkiya-3.png', alt: 'Nonkiya 店門的紅色布簾與立食吧檯' }
      ] },
      { parts: ['新世界區', { bold: '吃炸串' }, ' (隨意找)'] }
    ] },
    { time: '12:00', highlight: '自由活動、最後陪佳怡' },
    { time: '14:00', highlight: '到飯店拿行李', notes: [
      '佳怡往機場 約16:00到',
      { icon: '🚈', badge: 'HARUKA', badgeColor: 'blue', highlight: '往京都' },
      { prefix: '', emphasis: '28號：14:20~ 15:04', suffix: '' },
      { prefix: '', emphasis: '30號：14:50~ 15:34', suffix: '' },
      '32號：15:20~ 16:04',
      {
        icon: '🚇', line: '搭 ', badge: '烏丸線', badgeColor: 'green',
        details: ['到 四條站 (電梯4號出口)', { bold: '車費約 ¥220' }]
      },
      { icon: '🚶', line: '走路6分鐘', details: ['約16:00抵達'] }
    ] },
    { time: '16:00', highlight: '飯店 入住', notes: [
      { icon: '🍱', badge: '晚餐選擇', badgeColor: 'black' },
      { text: '東洋亭 百年漢堡排', href: 'https://maps.app.goo.gl/xdbjAtcy693DuTeu9' },
      { icon: '🚌', line: '搭到 四条河原町 (15分鐘)', details: [{ bold: '車費約 ¥230' }] },
      '午餐優惠~ 17:00止 (要吃要趕一下)',
      '或是不趕 直接吃正常時段',
      { photoLabel: '東洋亭 百年漢堡排', photoMode: 'overlay', photos: [
        { src: './assets/1208-toyotei-1.png', alt: '東洋亭鋁箔包漢堡排' },
        { src: './assets/1208-toyotei-2.png', alt: '荷包蛋與菇類佐漢堡排' },
        { src: './assets/1208-toyotei-3.png', alt: '東洋亭的洋食展示櫥窗' }
      ] },
      { parts: [{ text: '麵屋 豬一 本店', href: 'https://maps.app.goo.gl/vMfTKMDLJnRJPCRF9' }, ' (走路15分鐘)'] },
      { parts: [{ text: '麵屋 豬一 二店', href: 'https://maps.app.goo.gl/HgE293SwGxuEStZo6' }, ' (走路10分鐘)'] },
      '只能現場排隊',
      '晚餐17:30開始',
      '約1小時前去抽號碼',
      '⚠️ 低消一人一碗',
      '⚠️ 只能拍食物 不能拍店內',
      { photoLabel: '麵屋 豬一 二店', photoMode: 'overlay', photos: [
        { src: './assets/1208-inoichi-1.png', alt: '麵屋豬一的牛肉拉麵' },
        { src: './assets/1208-inoichi-2.png', alt: '麵屋豬一的叉燒拉麵' },
        { src: './assets/1208-inoichi-3.png', alt: '麵屋豬一二店的店面' }
      ] }
    ] },
    { time: '18:30', highlight: '自由活動', notes: [
      { parts: [{ bold: '逛街' }, '→ 四条河原町'] },
      { parts: [{ bold: '夜訪' }, '→ 八坂神社'] },
      '⚠️ 提前先準備隔天早餐'
    ] }
  ], reminders: [
    { prefix: '買茅乃舍 到 ', text: '大丸百貨', href: 'https://maps.app.goo.gl/uW5ouEe3p6XD7M1P6', suffix: ' 開到 20:00' },
    { parts: [
      '住宿附近超市 ',
      { text: 'Life超市', href: 'https://maps.app.goo.gl/YMumCDqTTwaukVE7' },
      '、',
      { text: '森田屋超市', href: 'https://maps.app.goo.gl/zc2CAnamkseKXnZc6' }
    ] },
    '隔天早出門晚回家，請早點休息'
  ]
});
