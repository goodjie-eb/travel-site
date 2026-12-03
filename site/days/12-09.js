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
    ] }
  ]
});
