// Independent bounded reference model; not compiled Atto or runtime evidence.
function cache(){
  // Tiny two-slot, two-generation cache; no generation wrap in this model.
  const actions=[];for(let slot=0;slot<2;slot++){actions.push(["alloc",slot,0],["free",slot,0],["free",slot,1],["free",slot,2],["write",slot,0],["write",slot,1],["write",slot,2]);}
  function explore(mutant){
    const init={g:[0,0],live:[false,false],written:[false,false]},q=[{...init,trace:[]}],seen=new Set([JSON.stringify(init)]);let edges=0;
    for(let i=0;i<q.length;i++)for(const [op,slot,ticket] of actions){
      const s=q[i],n={g:[...s.g],live:[...s.live],written:[...s.written]};
      if(op==="alloc"&&!n.live[slot]&&n.g[slot]<2){n.g[slot]++;n.live[slot]=true;n.written[slot]=false;}
      if(op!=="alloc"&&n.live[slot]&&(mutant||n.g[slot]===ticket)){
        if(op==="free"){n.live[slot]=false;n.written[slot]=false;}else n.written[slot]=true;
      }
      edges++;const trace=[...s.trace,[op,slot,ticket]];
      if(n.g[slot]<s.g[slot]||n.g[slot]>2||n.written.some((v,j)=>v&&!n.live[j])||[0,1].some(j=>j!==slot&&(n.g[j]!==s.g[j]||n.live[j]!==s.live[j]||n.written[j]!==s.written[j]))||op!=="alloc"&&(!s.live[slot]||ticket!==s.g[slot])&&(n.live[slot]!==s.live[slot]||n.written[slot]!==s.written[slot]))return {trace,edges};
      const k=JSON.stringify(n);if(!seen.has(k)){seen.add(k);q.push({...n,trace});}
    }
    return {states:q.length,edges};
  }
  const good=explore(false),bad=explore(true);if(good.trace||!bad.trace||good.states<20)throw Error("cache invariant or mutant check failed");return {good,bad};
}
console.log(JSON.stringify(cache()));
