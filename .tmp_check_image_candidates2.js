const ids = [
  '1529626455594-4ff0802cfb7e',
  '1518791841217-8f162f1e1131',
  '1497436072909-60f360e1d4b1',
  '1484417894907-623942c8ee29',
  '1516117172878-fd2c41f4a759',
  '1506794778202-cad84cf45f1d',
  '1494692531521-9e4ababd2ec2',
  '1444427169191-0c8d1d1e124a',
  '1497212522848-7facb6a3bfab',
  '1470770841072-f978cf4d019e',
  '1486310658054-24a790b53284',
  '1497212463772-4b0df3f5f5ab',
  '1500530855697-b586d89ba3ee',
  '1500534314209-a25ddb2bd429',
  '1519681393784-d120267933ba',
  '1528561685721-6ff5745e1b1b',
  '1512472542638-7a5d45a8f0b4',
  '1517841905240-472988babdf9',
  '1500534387523-4f1613bc0f4d',
  '1516461015070-5c5c6f5e1e34'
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
