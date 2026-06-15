const urls = [
  'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1491933381576-6f39f1b9b4d5?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1541753866384-0b2f6b8f5b57?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544739313-1cf7ee0b1f6b?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=1600&auto=format&fit=crop'
];
(async () => {
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
      console.log(res.status, url);
    } catch (err) {
      console.log('ERROR', url, err.message || err);
    }
  }
})();
