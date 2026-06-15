const ids = [
  '1529626455594-4ff0802cfb7e',
  '1502052710417-cd3c1fa0463d',
  '1518791841217-8f162f1e1131',
  '1497436072909-60f360e1d4b1',
  '1487412947143-5c2d7e3e1f77',
  '1544717302-7d4f0e66af2a',
  '1544005313-94ddf0286dfd',
  '1495562566744-9d1785dbc3f4',
  '1484417894907-623942c8ee29',
  '1494522963088-cc1cf2e96d5d',
  '1511919884226-8f4f9afd2f1d',
  '1506804905252-473c313aeb84',
  '1520974737037-2f2f4eb5212c',
  '1547097467-6c5e5c22d1a1',
  '1522644133-b8f7d8a3a643',
  '1500530568811-66c0ac0b5e0c',
  '1516117172878-fd2c41f4a759',
  '1548197365-1ac20f9bcf3c',
  '1506794778202-cad84cf45f1d',
  '1500533565790-7c29c1b3a673'
];

(async () => {
  for (const id of ids) {
    const url = `https://images.unsplash.com/photo-${id}?q=80&w=1600&auto=format&fit=crop`;
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
      console.log(id, res.status, url);
    } catch (err) {
      console.log(id, 'ERR', err.message, url);
    }
  }
})();
