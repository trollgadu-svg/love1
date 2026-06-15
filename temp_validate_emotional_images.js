const urls = [
  'https://images.unsplash.com/photo-1591969851586-adbbd4accf81?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1615966650071-855b15f29ad1?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1592398289517-d9437d109bc2?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1540076156429-35ffe82b7870?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1541089404510-5c9a779841fc?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1501901609772-df0848060b33?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1513279922550-250c2129b13a?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1559435578-231f6137aac5?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1525206809752-65312b959c88?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1541385496969-a3edfa5a94ed?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1496602910407-bacda74a0fe4?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1514480657081-a987d9a45e90?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1566759996874-04d713cc224a?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1621621667797-e06afc217fb0?q=80&w=1600&auto=format&fit=crop'
];

(async () => {
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      console.log(res.status, url);
    } catch (error) {
      console.error('ERROR', url, error.message || error);
    }
  }
})();
