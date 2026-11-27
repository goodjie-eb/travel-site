(window.TRIP_DAYS ||= []).push({
  title: '12/7', subtitle: '勝尾寺', items: [
    { time: '06:30', highlight: '出門', notes: [
      { icon: '🚶', line: '到 天王寺車站 (15分鐘)' },
      {
        icon: '🚇', line: '搭 ', badge: '御堂筋線',
        details: ['至 箕面萱野站 (45分鐘)', { bold: '車費約 ¥580' }]
      }
    ] },
    { time: '07:30', highlight: '箕面萱野站', notes: [
      {
        icon: '🚕', line: '計程車前往 (15分鐘)',
        details: ['南出口 招呼站', '(巴士站牌對面)', { bold: '車費約 ¥3,600' }]
      },
      '📍 分兩台 可找人分'
    ] },
    { time: '08:00', highlight: '勝尾寺', notes: [
      '入山費 ¥500 / 人',
      '📍 明信片蓋張',
      '📍 買達摩、御守',
      '📍 停留約 2.5小時',
      '📍 離開前先上廁所！'
    ], photosBelowHeading: true, photoMode: 'overlay', photos: [
      { src: './assets/1207-katsuoji-1.png', alt: '勝尾寺一整櫃紅色達摩' },
      { src: './assets/1207-katsuoji-2.png', alt: '勝尾寺的紅橋與秋日楓葉' },
      { src: './assets/1207-katsuoji-3.png', alt: '勝尾寺門前手持的小達摩' }
    ] },
    { time: '11:00', highlight: '前往箕面瀑布', notes: [
      {
        icon: '🚕', line: '計程車前往 (5分鐘)',
        details: [
          '勝尾寺門口 可以攔',
          { bold: '車費約 ¥1,500' },
          '(走路要40分鐘)',
          '到 大日駐車場 下車'
        ]
      },
      { icon: '🚶', line: '到 箕面瀑布 (20分鐘)', details: ['約11:30~11:40 到'] },
      '📍 離開瀑布前 上廁所！'
    ], photosBelowHeading: true, photos: [
      { src: './assets/1207-waterfall-1.png', alt: '箕面瀑布與兩旁的秋日紅葉' }
    ] },
    { time: '12:00', highlight: '散步 下山', notes: [
      {
        icon: '🚶', line: '到 阪急箕面站 (1小時)',
        details: ['沿途經過：箕面公園、', '瀧安寺、昆蟲館、餐廳']
      },
      '📍 如中間用餐 再抓1小時'
    ] },
    { time: '14:00', highlight: '到 阪急箕面站', notes: [
      {
        icon: '🚌', line: '搭回 箕面萱野站 (15分鐘)',
        details: ['(36號、21號公車)', '約14:20到', { bold: '車費約 ¥250' }]
      }
    ] },
    { time: '15:00', highlight: '回 大阪市區', notes: [
      {
        icon: '🚇', line: '搭 ', badge: '御堂筋線',
        details: ['至 心齋橋站 (35分鐘)', '約 15:35抵達', { bold: '車費約 ¥530' }]
      }
    ] },
    { time: '15:40', highlight: '自由活動', notes: ['18:10集合 慢慢走到餐廳'] },
    { time: '18:30', highlight: '晚餐', notes: [
      { text: '忍鬨燒肉 日本橋店', href: 'https://maps.app.goo.gl/tSCjVkUKKfzLY6Ek7' },
      { prefix: '預約時間：', emphasis: '18:30', suffix: '、6位' }
    ], photoMode: 'overlay', photos: [
      { src: './assets/1207-yakiniku-1.png', alt: '塞滿蔥花的厚切牛舌' },
      { src: './assets/1207-yakiniku-2.png', alt: '燒肉拼盤與蛋黃牛肉卷' },
      { src: './assets/1207-yakiniku-3.png', alt: '忍鬨燒肉日本橋店的店面招牌' }
    ] },
    { time: '20:00', highlight: '回飯店', notes: [
      { icon: '🚇', line: '搭 ', badge: '堺筋線', badgeColor: 'brown', route: '日本橋→ 動物園前', routeBelow: true },
      {
        icon: '🚇', line: '轉 ', badge: '御堂筋線',
        route: '動物園前→ 天王寺', routeBelow: true, followUp: { bold: '車費約 ¥190' }
      }
    ] }
  ]
});
