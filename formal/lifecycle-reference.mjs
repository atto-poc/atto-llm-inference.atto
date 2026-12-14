// Independent abstract model of current sequential POC bounds; no compiler refinement claim.
function cacheLifecycle(){
  const actions=[];for(let r=-1;r<=2;r++){for(let t=-1;t<=5;t++)actions.push(["reserve",r,t]);for(let g=-1;g<=3;g++)actions.push(["cancel",r,g]);}
  function explore(mutant){
    const init={tokens:[0,0],gen:[0,0]},q=[{s:init,trace:[]}],seen=new Set([JSON.stringify(init)]);let edges=0;
    for(let i=0;i<q.length;i++)for(const [op,r,v] of actions){
      const {s,trace}=q[i],n={tokens:[...s.tokens],gen:[...s.gen]};
      const inRange=r===0||r===1,used=s.tokens[0]+s.tokens[1];
      const expected=inRange&&(op==="reserve"?v>=1&&v<=4&&used+v<=4&&s.tokens[r]===0&&s.gen[r]<2:s.tokens[r]>0&&v===s.gen[r]);
      const accepted=inRange&&(op==="reserve"?v>=1&&v<=4&&(mutant==="budget"||used+v<=4)&&s.tokens[r]===0&&(mutant==="wrap"||s.gen[r]<2):s.tokens[r]>0&&(mutant==="stale"||v===s.gen[r]));
      if(accepted){if(op==="reserve"){n.tokens[r]=v;n.gen[r]=(n.gen[r]+1)%(mutant==="wrap"?3:100);}else n.tokens[r]=0;}
      edges++;
      const valid=n.tokens.every((x,j)=>x>=0&&x<=4&&(!x||n.gen[j]>0))&&n.tokens[0]+n.tokens[1]<=4&&n.gen.every((x,j)=>x>=s.gen[j]&&x<=2)&&[0,1].every(j=>j===r||n.tokens[j]===s.tokens[j]&&n.gen[j]===s.gen[j]);
      if(!valid||expected!==accepted||!expected&&JSON.stringify(n)!==JSON.stringify(s))return {edges,witness:[...trace,[op,r,v]]};
      const key=JSON.stringify(n);if(!seen.has(key)){seen.add(key);q.push({s:n,trace:[...trace,[op,r,v]]});}
    }
    return {states:q.length,edges};
  }
  const correct=explore("none"),budget=explore("budget"),wrap=explore("wrap"),stale=explore("stale");
  if(correct.witness||!budget.witness||!wrap.witness||!stale.witness||correct.states<30||correct.edges!==correct.states*48)throw Error("coverage");
  return {correct,budget,wrap,stale};
}
console.log(JSON.stringify(cacheLifecycle()));
