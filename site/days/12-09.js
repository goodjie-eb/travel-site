(window.TRIP_DAYS ||= []).push({
  title: '12/9', subtitle: '宇治、奈良', items: [
    { time: '08:15', highlight: '出門', notes: [
      {
        icon: '🚇', line: '搭 ', badge: '烏丸線', badgeColor: 'green',
        details: ['到 京都站 轉JR', { bold: '車費約 ¥220' }]
      },
      {
        icon: '🚈', line: '搭 ', badge: '奈良線', badgeColor: 'brown',
        details: ['JR京都→ JR宇治', '08:35→ 08:59']
      },
      { icon: '🚶', line: '步行10分鐘 到 平等院' }
    ] },
    { time: '09:00', highlight: '宇治散策', notes: [
      { text: '平等院', href: 'https://maps.app.goo.gl/SESxe3xhPPyeQYNX7' },
      { photoLabel: '平等院', photoMode: 'overlay', photos: [
        { src: './assets/1209-byodoin-1.jpg', alt: '平等院鳳凰堂與倒影池景' },
        { src: './assets/1209-byodoin-2.jpg', alt: '平等院庭園的朱紅色木橋與池塘' }
      ] },
      { text: '宇治橋', href: 'https://maps.app.goo.gl/k3JtwxjMta8yzysB7' },
      { photoLabel: '宇治橋', photoMode: 'overlay', photos: [
        { src: './assets/1209-ujibashi-1.jpg', alt: '宇治川河畔與朱紅小橋秋景' },
        { src: './assets/1209-ujibashi-2.jpg', alt: '橫跨宇治川的木造宇治橋' }
      ] }
    ] },
    { time: '10:30', highlight: '吃吃喝喝', notes: [
      { text: '中村藤吉本店', href: 'https://maps.app.goo.gl/gvdRB8nRX9Fdr78j8' },
      '無法預約 10:00先抽號碼牌',
      '過號太久會要重抽',
      { photoLabel: '中村藤吉本店', photoMode: 'overlay', photos: [
        { src: './assets/1209-nakamura-1.jpg', alt: '中村藤吉本店門口的麻布暖簾' },
        { src: './assets/1209-nakamura-2.jpg', alt: '中村藤吉本店的竹筒抹茶芭菲' },
        { src: './assets/1209-nakamura-3.jpg', alt: '中村藤吉的竹筒抹茶凍與白玉冰淇淋' }
      ] },
      { text: '伊藤久右衛門', href: 'https://maps.app.goo.gl/Re9trrHTbNQheZLQ8' },
      { photoLabel: '伊藤久右衛門', photoMode: 'overlay', photos: [
        { src: './assets/1209-itohkyuemon-1.jpg', alt: '伊藤久右衛門的木質招牌與宇治茶布簾外觀' },
        { src: './assets/1209-itohkyuemon-2.jpg', alt: '伊藤久右衛門茶房的抹茶蕎麥麵與聖代套餐' },
        { src: './assets/1209-itohkyuemon-3.jpg', alt: '伊藤久右衛門的宇治抹茶咖哩飯與甜點' }
      ] }
    ] },
    { time: '12:20', highlight: '搭車 前往奈良', notes: [
      {
        icon: '🚈', line: '搭 ', badge: '奈良線', badgeColor: 'brown',
        details: ['JR宇治→ JR奈良', '12:26→ 13:10', '12:56→ 13:40', { bold: '車費約 ¥510' }]
      },
      {
        icon: '🚌', line: '搭 公車 到 縣廳東站',
        details: ['(Kenchoazuma)', { bold: '車費約 ¥250' }]
      },
      { icon: '🚶', line: '步行約5分鐘 到春日大社' }
    ] },
    { time: '13:50', highlight: '春日大社', photoMode: 'overlay', photos: [
      { src: './assets/1209-kasuga-1.jpg', alt: '春日大社朱紅色南門與吊燈籠' },
      { src: './assets/1209-kasuga-2.jpg', alt: '春日大社可愛的白鹿造型神籤' }
    ] },
    { time: '15:20', highlight: '移動至 近鐵奈良站' },
    { time: '16:00', highlight: '搭觀光巴士(第4班) 上若草山', photoMode: 'overlay', photos: [
      { src: './assets/1209-bus-1.jpg', alt: '奈良定期觀光巴士外觀' },
      { src: './assets/1209-bus-2.jpg', alt: '若草山頂觀光巴士每日四班時刻表' }
    ] },
    { time: '16:35', highlight: '若草山 山頂', notes: ['停留45分鐘'], photoMode: 'overlay', photos: [
      { src: './assets/1209-wakakusa-1.jpg', alt: '從若草山山頂眺望奈良市景' },
      { src: './assets/1209-wakakusa-2.jpg', alt: '若草山山頂草地上休息的鹿群' },
      { src: './assets/1209-wakakusa-3.jpg', alt: '若草山山坡上的小鹿與奈良遠景' }
    ] },
    { time: '17:20', highlight: '搭原車下山', notes: ['17:45 抵近鐵奈良站', '17:50 抵 JR奈良站'] }
  ]
});
