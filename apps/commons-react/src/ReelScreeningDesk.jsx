import React, { useEffect, useState } from "react";
import { SCREENING_STATIONS,createScreeningInvite,parseScreeningInvite,screeningStatus } from "./reelScreening.mjs";
export default function ReelScreeningDesk(){
  const [channel,setChannel]=useState(51);
  const [text,setText]=useState("");
  const [invite,setInvite]=useState(null);
  const [notice,setNotice]=useState("");
  const [now,setNow]=useState(()=>Date.now());
  useEffect(()=>{
    if(!invite)return;
    const timer=setInterval(()=>setNow(Date.now()),1000);
    return ()=>clearInterval(timer);
  },[invite]);
  function make(){
    const time=Date.now(), next=createScreeningInvite(channel,time+5*60000);
    setNow(time);setInvite(next);setText(JSON.stringify(next));setNotice("Copy the invitation to share a proposed channel and UTC time.");
  }
  function inspect(){
    const time=Date.now(), next=parseScreeningInvite(text,time);
    setNow(time);setInvite(next);setNotice(next?"Appointment inspected locally. No connection or playback started.":"Invalid, expired or out-of-range invitation.");
    if(next)setChannel(next.channel);
  }
  return <section className="reel-house-player" aria-label="REEL Together screening invitations">
    <h3>REEL Together · screening appointment</h3>
    <p>Share a channel and UTC start time manually. No connected room, synchronized player or verified media.</p>
    <label>Archive station <select value={channel} onChange={e=>{setChannel(Number(e.target.value));setInvite(null);setText("");setNotice("");}}>
      {SCREENING_STATIONS.map(s=><option key={s.channel} value={s.channel}>CH {String(s.channel).padStart(3,"0")} · {s.name}</option>)}
    </select></label>
    <div className="reel-house-media-actions">
      <button type="button" onClick={make}>Create invitation (+5 min)</button>
      <button type="button" onClick={inspect}>Inspect invitation</button>
      <button type="button" onClick={()=>{setInvite(null);setText("");setNotice("");}}>Clear</button>
    </div>
    <label>Share or paste invitation JSON<textarea rows={4} maxLength={1024} spellCheck={false} value={text} onChange={e=>{setText(e.target.value);setInvite(null);setNotice("");}} /></label>
    {invite&&<p>{SCREENING_STATIONS.find(s=>s.channel===invite.channel)?.name} · {new Date(invite.startsAtMs).toISOString()} · {screeningStatus(invite,now)}</p>}
    <p role="status">{notice}</p>
    <p>Use your own authorized media separately. An invitation does not start or seek the cinema player.</p>
  </section>;
}
