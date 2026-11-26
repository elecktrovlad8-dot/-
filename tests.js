
const g=require('./game.js');const assert=require('assert');
let s=g.newSession();assert.equal(s.trust,7);assert.equal(s.locations[0].sparks,3);
g.applyCard(s,g.CARDS[0]);assert.equal(s.locations.find(l=>l.id==='chat').sparks,4);assert.equal(s.trust,5);assert.equal(s.locations[1].status,'explosion');
g.addSparks(s,'chat',-2,'t');assert.equal(s.locations[1].status,'warning');
s.currentPhase='actions';let m=g.DEPTS[1];
assert(g.runAction(s,'mod',g.ACTIONS.mod[0],'cafeteria'));
assert.equal(g.runAction(s,'mod',g.ACTIONS.mod[0],'chat'),null);assert.equal(s.departments[1].actionPoints,1);
assert(g.runAction(s,'mod',g.ACTIONS.mod[2],'chat'));
s.evidence.slice(0,3).forEach(e=>e.isOpened=true);assert.equal(g.trueFound(s),3);
assert(g.publish(s));assert.equal(g.checkResult(s),'victory');
let t=g.newSession();g.setTrust(t,-7,'x');assert.equal(t.status,'finished');assert.equal(t.result.status,'defeat');
let u=g.newSession();g.silencePhase(u);assert.equal(u.locations[0].sparks,4);
assert.equal(g.publish(g.newSession()),false);
console.log('OK');
