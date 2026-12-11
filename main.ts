import f from"fs"
let p=f.globSync('/input/*.in')[0]
f.writeFileSync('/output/'+p.slice(7,-2)+'out',(''+f.readFileSync(p)).replace(/\d\n?|(.)\1*/g,(m,c)=>m.length+c||''))
