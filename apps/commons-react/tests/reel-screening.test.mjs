import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {SCREENING_STATIONS,createScreeningInvite,parseScreeningInvite,screeningStatus} from "../src/reelScreening.mjs";
test("REEL appointment parity fixture, boundaries and station roster",()=>{
 const t=1000000,invite=createScreeningInvite(54,t);
 assert.equal(SCREENING_STATIONS.length,12);
 assert.deepEqual(invite,{schema:"REEL_SCREENING_INVITE_V1",channel:54,startsAtMs:t,expiresAtMs:t+7200000,playbackAuthorized:false,publicationAuthorized:false});
 assert.deepEqual(parseScreeningInvite(JSON.stringify(invite),t-1),invite);
 assert.equal(screeningStatus(invite,t-1),"Upcoming appointment");
 assert.equal(screeningStatus(invite,t),"Appointment window active");
 assert.equal(parseScreeningInvite(JSON.stringify(invite),t+7200000),null);
 assert.equal(screeningStatus(invite,t+7200000),"Appointment expired");
});
test("reject malformed, oversized, unauthorized, far-future and route-injected invitations",()=>{
 const t=1000000,v=createScreeningInvite(54,t);
 for(const x of ["{","x".repeat(1025),JSON.stringify({...v,channel:50}),JSON.stringify({...v,playbackAuthorized:true}),JSON.stringify({...v,mediaUrl:"https://example.org"}),JSON.stringify({...v,expiresAtMs:t+1}),JSON.stringify(createScreeningInvite(54,t+86400001))])
  assert.equal(parseScreeningInvite(x,t),null);
 assert.equal(createScreeningInvite(63,t),null);
 assert.equal(parseScreeningInvite(JSON.stringify(v),NaN),null);
});
test("REEL House mounts explicit appointment desk independently of player",()=>{
 const source=readFileSync(new URL("../src/ReelHouseXR.jsx",import.meta.url),"utf8");
 assert.match(source,/<ReelScreeningDesk\s*\/>/);
 const desk=readFileSync(new URL("../src/ReelScreeningDesk.jsx",import.meta.url),"utf8");
 assert.doesNotMatch(desk,/fetch\(|<video|<audio|localStorage|currentTime\s*=/);
});
