import f from"fs"
let p=f.globSync('/input/*')[0]
f.writeFileSync(p.replace(/in/g,'out'),(''+f.readFileSync(p)).replace(/\d\n?|(.)\1*/g,(m,c)=>m.length+c||''))
