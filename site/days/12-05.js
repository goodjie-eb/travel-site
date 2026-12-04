(window.TRIP_DAYS ||= []).push({
  title: '12/5', subtitle: '前往日本', items: [
    { time: '04:00', highlightTime: true, highlight: '集合', text: '桃園機場第1航廈 虎航7號櫃台' },
    { time: '07:00', highlight: '飛機起飛' },
    { time: '10:25', highlight: '抵達 關西機場', notes: ['入境抓1小時、出來後一樓換票券(HARUKA)'] },
    { time: '12:14', highlight: '前往 天王寺', notes: [
      {
        icon: '🚈', badge: 'HARUKA', badgeColor: 'blue', badgeSuffix: '(22)',
        route: '約12:48抵達', followUp: '後面班次：12:44、13:14'
      },
      { icon: '🚶', line: '到飯店 ', text: 'YUMERA Hotel', href: '?page=stay' }
    ] },
    { time: '13:20', highlight: '飯店 寄放行李' },
    { time: '14:00', highlight: '午餐', notes: [
      { text: '江戶前迴轉壽司 MIO廣場店', href: 'https://maps.app.goo.gl/6K5PET6hxTrPwi4VA' },
      '無法預先預約、平板點餐'
    ], photoMode: 'overlay', photos: [
      { src: './assets/1205-sushi-1.png', alt: '江戶前迴轉壽司店內座位與吧檯' },
      { src: './assets/1205-sushi-2.png', alt: '迴轉輸送帶與平板點餐畫面' },
      { src: './assets/1205-sushi-3.png', alt: '鮭魚握壽司拼盤' },
      { src: './assets/1205-sushi-4.png', alt: '握壽司與軍艦壽司拼盤' }
    ] },
    { time: '15:30', highlight: '自由活動', notes: [
      '飯店16:00可入住',
      { parts: [
        '一起先逛 ',
        { text: 'UNIQLO', href: 'https://maps.app.goo.gl/K8ARQbqisbVgeaLN7' },
        '、',
        { text: 'GU', href: 'https://maps.app.goo.gl/GPeGbg8TYnkZ1xdW6' },
        '、伊藤洋華堂超市'
      ] },
      '📍環球組買隔天早餐'
    ] }
  ], reminders: [
    '天王寺商圈很大，提前查好想逛的品牌位置',
    { text: "阿倍野Q's Mall", href: 'https://maps.app.goo.gl/1whDqMtxA7q1XrLUA', suffix: '的B1有伊藤洋華堂超市' },
    '飯店附近商店較少，宵夜零食在商圈先買',
    '環球組隔天要早起，請早點休息'
  ]
});
