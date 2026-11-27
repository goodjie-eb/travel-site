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
      ] }
    ] }
  ]
});
