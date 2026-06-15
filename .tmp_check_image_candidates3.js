const ids=[
  '1591969851586-adbbd4accf81',
  '1615966650071-855b15f29ad1',
  '1592398289517-d9437d109bc2',
  '1540076156429-35ffe82b7870',
  '1474552226712-ac0f0961a954',
  '1541089404510-5c9a779841fc',
  '1501901609772-df0848060b33',
  '1513279922550-250c2129b13a',
  '1559435578-231f6137aac5',
  '1525206809752-65312b959c88',
  '1541385496969-a3edfa5a94ed',
  '1496602910407-bacda74a0fe4',
  '1514480657081-a987d9a45e90',
  '1566759996874-04d713cc224a',
  '1621621667797-e06afc217fb0'
];
(async()=>{
  for(const id of ids){
    const url=`https://images.unsplash.com/photo-${id}?q=80&w=1600&auto=format&fit=crop`;
    try{ const res=await fetch(url,{method:'HEAD',redirect:'follow'}); console.log(id,res.status,url);} catch(err){console.log(id,'ERR',err.message,url);} }
})();
