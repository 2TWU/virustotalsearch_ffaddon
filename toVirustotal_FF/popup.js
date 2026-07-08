document.getElementById('query').addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    const query = event.target.value.trim();
    if (query) {
      // VirusTotal 的搜尋 URL 結構
      const url = `https://www.virustotal.com/gui/search/${encodeURIComponent(query)}`;
      
      // 在新標籤頁開啟網址
      browser.tabs.create({ url: url });
      
      // 關閉輸入框視窗
      window.close();
    }
  }
});