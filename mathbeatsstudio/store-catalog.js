/* CeeDaBU store: the catalog and the store settings (added Dec 12, 2026)
   This is the one file to edit when something changes in the store.

   HOW TO TURN ON BUYING (once you have a payment account):
   1. In your payment account, make a payment link for each album (and each track, if you sell tracks).
      Most payment companies call this a "payment link" or "buy button link". It is a web address that starts with https://
   2. Paste that address between the quotes on the album's  buy:""  line below (or the track's  buy:"" ).
   3. Put the price between the quotes on the  price:""  line, for example price:"$7.99".
   That's all. A Buy button shows for anything that has a link. Anything without one shows "Checkout opens soon".

   HOW TO ADD STORE LINKS (once an album is out on Amazon Music, Spotify or Apple Music):
   Paste the album's page address into  amazon:"" ,  spotify:""  or  apple:"" . Empty ones stay hidden.

   HOW TO ADD AN ALBUM: copy one album block, give it a new id, and put its web-size audio files in /store-music
   (AAC .m4a at 96 kbps keeps a 4-minute track near 3 MB). */
window.CEEDABU_STORE={
 artist:"CeeDaBU",
 tagline:"Music made in Math Beats Studio",
 /* "full" plays whole tracks. A number, like 60, plays only that many seconds of each track as a preview. */
 listen:"full",
 albums:[
  {id:"steady",title:"Steady State",kind:"Album",year:"2026",genre:"Focus EDM",
   blurb:"Eight original focus tracks, 96 to 128 BPM, built on math ideas from prime numbers to Euler.",
   art:{seed:0,hue:200},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Prime Pulse",f:"ss-01-prime-pulse.m4a",len:"3:45",price:"",buy:""},
    {t:"Golden Ratio Drive",f:"ss-02-golden-ratio-drive.m4a",len:"3:38",price:"",buy:""},
    {t:"Fourier Lanes",f:"ss-03-fourier-lanes.m4a",len:"3:36",price:"",buy:""},
    {t:"Heat Equation",f:"ss-04-heat-equation.m4a",len:"4:30",price:"",buy:""},
    {t:"Fibonacci Steps",f:"ss-05-fibonacci-steps.m4a",len:"3:30",price:"",buy:""},
    {t:"Standing Wave",f:"ss-06-standing-wave.m4a",len:"3:41",price:"",buy:""},
    {t:"Euler's Night",f:"ss-07-eulers-night.m4a",len:"4:06",price:"",buy:""},
    {t:"Steady State",f:"ss-08-steady-state.m4a",len:"4:42",price:"",buy:""}
   ]},
  {id:"canon",title:"Canon to Silent Night",kind:"Album",year:"2026",genre:"EDM, Christmas",
   blurb:"Fifteen tracks: eight public domain classics turned into EDM, five CeeDaBU winter originals, and Silent Night twice to close.",
   art:{seed:6,hue:350},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Canon in D",f:"cs-01-canon-in-d.m4a",len:"3:53",price:"",buy:""},
    {t:"Ode to Joy",f:"cs-02-ode-to-joy.m4a",len:"1:37",price:"",buy:""},
    {t:"Greensleeves",f:"cs-03-greensleeves.m4a",len:"2:22",price:"",buy:""},
    {t:"Für Elise",f:"cs-04-fur-elise.m4a",len:"1:15",price:"",buy:""},
    {t:"Amazing Grace",f:"cs-05-amazing-grace.m4a",len:"2:18",price:"",buy:""},
    {t:"Joy to the World",f:"cs-06-joy-to-the-world.m4a",len:"2:02",price:"",buy:""},
    {t:"Jingle Bells",f:"cs-07-jingle-bells.m4a",len:"1:42",price:"",buy:""},
    {t:"Deck the Halls",f:"cs-08-deck-the-halls.m4a",len:"1:34",price:"",buy:""},
    {t:"Reindeer Run",f:"cs-09-reindeer-run.m4a",len:"1:53",price:"",buy:""},
    {t:"Spinning Top",f:"cs-10-spinning-top.m4a",len:"1:36",price:"",buy:""},
    {t:"Seven Lights",f:"cs-11-seven-lights.m4a",len:"2:38",price:"",buy:""},
    {t:"Lantern Parade",f:"cs-12-lantern-parade.m4a",len:"3:12",price:"",buy:""},
    {t:"Midwinter Sun",f:"cs-13-midwinter-sun.m4a",len:"2:15",price:"",buy:""},
    {t:"Silent Night",f:"cs-14-silent-night.m4a",len:"1:58",price:"",buy:""},
    {t:"Silent Night (Slowed Down)",f:"cs-15-silent-night-slowed-down.m4a",len:"4:48",price:"",buy:""}
   ]},
  {id:"silentedit",title:"Silent Night (Math Beats Edit)",kind:"Single",year:"2026",genre:"EDM, Christmas",
   blurb:"The public domain carol at 112 BPM with bells and a trombone line.",
   art:{seed:3,hue:45},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Silent Night (Math Beats Edit)",f:"ss-silent-night-math-beats-edit.m4a",len:"2:27",price:"",buy:""}
   ]}
 ]
};
