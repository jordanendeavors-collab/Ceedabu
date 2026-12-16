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
   (AAC .m4a at 96 kbps keeps a 4-minute track near 3 MB).

   cover:"store-art/name.jpg" uses a real cover picture (600 x 600 JPG in /store-art) in place of the drawn one.
   shelf:true puts an album in the smaller "More from CeeDaBU" part of the store and in the small covers row in the studio. */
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
   blurb:"Fifteen tracks: classics and carols rebuilt as new beats, five CeeDaBU winter originals, and Silent Night twice to close.",
   art:{seed:6,hue:350},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Canon in D (Synthwave Beat)",f:"cs2-01-canon-in-d.m4a",len:"4:53",price:"",buy:"",h:"Johann Pachelbel, a German organist, wrote this canon in the late 1600s for three violins over a bass line of eight notes that repeats 28 times. It sat forgotten for about 200 years, was first published in 1919, and became famous after a 1968 recording."},
    {t:"Ode to Joy (Trance Beat)",f:"cs2-02-ode-to-joy.m4a",len:"1:38",price:"",buy:"",h:"Ode to Joy is the finale of Beethoven's Ninth Symphony, first played in Vienna on May 7, 1824. Beethoven was almost completely deaf when he wrote it. The words come from Friedrich Schiller's 1785 poem, and the tune is now the anthem of Europe."},
    {t:"Greensleeves (Landler Beat)",f:"cs2-03-greensleeves.m4a",len:"2:27",price:"",buy:"",h:"Greensleeves is an English folk song first registered in London in 1580, and Shakespeare mentions it in The Merry Wives of Windsor. A legend says Henry VIII wrote it, but there's no evidence. In 1865 William Chatterton Dix set new Christmas words to it: What Child Is This?"},
    {t:"Für Elise (Melodic Techno Beat)",f:"cs2-04-fur-elise.m4a",len:"1:33",price:"",buy:"",h:"Beethoven wrote this short piano piece in 1810, but it wasn't published until 1867, forty years after he died. Nobody knows for sure who Elise was. One idea is that the name was misread from his handwriting and it was meant for his student Therese Malfatti."},
    {t:"Amazing Grace (Worship Beat)",f:"cs2-05-amazing-grace.m4a",len:"3:05",price:"",buy:"",h:"John Newton, a former slave-ship captain who turned against the trade and became a minister, wrote these words for a New Year's sermon in 1773. They were published in 1779. The tune we sing today, called New Britain, was paired with the words in 1835."},
    {t:"Joy to the World (Big Room Beat)",f:"cs2-06-joy-to-the-world.m4a",len:"2:02",price:"",buy:"",h:"Isaac Watts wrote these words in 1719 as a retelling of Psalm 98, and they weren't meant as a Christmas song. Lowell Mason arranged the tune we know in 1839. It's now one of the most published Christmas hymns in North America."},
    {t:"Jingle Bells (Happy Hardcore Beat)",f:"cs2-07-jingle-bells.m4a",len:"2:27",price:"",buy:"",h:"James Lord Pierpont published this in 1857 as One Horse Open Sleigh, a song about sleigh racing that never mentions Christmas. In December 1965 the Gemini 6 astronauts played it on a harmonica and bells, making it the first song played in space."},
    {t:"Deck the Halls (Moombahton Beat)",f:"cs2-08-deck-the-halls.m4a",len:"2:12",price:"",buy:"",h:"The tune comes from Nos Galan, an old Welsh song for New Year's Eve that goes back to at least the 1700s. The fa la la lines echo the harp parts it was danced to. Scottish musician Thomas Oliphant wrote the English words in 1862."},
    {t:"Reindeer Run (Hardstyle Beat)",f:"cs2-09-reindeer-run.m4a",len:"2:09",price:"",buy:"",h:"A CeeDaBU original, and not Rudolph. Reindeer are the only deer where both males and females grow antlers. In the far north of Norway, Sweden and Finland, the Sámi people have herded reindeer for hundreds of years."},
    {t:"Spinning Top (Happy Hardcore Beat)",f:"cs2-10-spinning-top.m4a",len:"1:54",price:"",buy:"",h:"A CeeDaBU original, inspired by the dreidel, the four-sided top spun during the eight nights of Hanukkah. Its Hebrew letters nun, gimel, hei and shin stand for a great miracle happened there. In Israel the last letter is pe, for here."},
    {t:"Seven Lights (Mood Trap Beat)",f:"cs2-11-seven-lights.m4a",len:"2:18",price:"",buy:"",h:"A CeeDaBU original, inspired by Kwanzaa, created in 1966 by Maulana Karenga and celebrated from December 26 to January 1. Each night one of seven candles is lit on the kinara, one for each of its seven principles, such as unity and faith."},
    {t:"Lantern Parade (Garage Beat)",f:"cs2-12-lantern-parade.m4a",len:"2:26",price:"",buy:"",h:"A CeeDaBU original, inspired by the Lantern Festival on the 15th day of the Lunar New Year, the first full moon of the year. Families hang and carry lanterns and solve riddles written on them, a custom that goes back about 2,000 years."},
    {t:"Midwinter Sun (Polska Mix)",f:"cs2-13-midwinter-sun.m4a",len:"2:09",price:"",buy:"",h:"A CeeDaBU original in the style of the polska, a Nordic folk dance in three beats that came to Sweden around the 1600s. Midwinter is the solstice around December 21, the shortest day. In the far north the sun doesn't rise at all for weeks."},
    {t:"Silent Night (Deep House Beat)",f:"cs2-14-silent-night.m4a",len:"2:38",price:"",buy:"",h:"Silent Night was first sung on Christmas Eve 1818 in St. Nicholas Church in Oberndorf, Austria. Joseph Mohr wrote the words and Franz Xaver Gruber wrote the music, played that night on a guitar. It has since been translated into hundreds of languages."},
    {t:"Silent Night (Snowfall Mix)",f:"cs2-15-silent-night-snowfall.m4a",len:"2:52",price:"",buy:"",h:"On Christmas Eve 1914, during the First World War, soldiers on both sides of the Western Front sang Silent Night across the trenches, and in places a short truce followed. In 2011 Austria added the carol to its list of living cultural heritage."}
   ]},
  {id:"silentedit",title:"Silent Night (Math Beats Edit)",kind:"Single",year:"2026",genre:"EDM, Christmas",
   blurb:"The public domain carol at 112 BPM with bells and a trombone line.",
   art:{seed:3,hue:45},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Silent Night (Math Beats Edit)",f:"ss-silent-night-math-beats-edit.m4a",len:"2:27",price:"",buy:"",h:"Silent Night was first sung on Christmas Eve 1818 in St. Nicholas Church in Oberndorf, Austria. Joseph Mohr wrote the words and Franz Xaver Gruber wrote the music, played that night on a guitar. It has since been translated into hundreds of languages."}
   ]},
  {id:"fivedoors",title:"Five Doors",kind:"EP",year:"2026",genre:"Electronic, Christian",shelf:true,
   blurb:"Five tracks, from calm water to a 140 BPM finish.",
   cover:"store-art/five-doors.jpg",art:{seed:7,hue:0},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Still Water",f:"fd-01-still-water.m4a",len:"4:24",price:"",buy:""},
    {t:"Neon Shepherd",f:"fd-02-neon-shepherd.m4a",len:"3:52",price:"",buy:""},
    {t:"Fuego Santo",f:"fd-03-fuego-santo.m4a",len:"3:18",price:"",buy:""},
    {t:"Open Door",f:"fd-04-open-door.m4a",len:"4:13",price:"",buy:""},
    {t:"Breakthrough at 140",f:"fd-05-breakthrough-at-140.m4a",len:"3:00",price:"",buy:""}
   ]},
  {id:"psalm150",title:"Psalm 150 Sessions",kind:"Album",year:"2026",genre:"Electronic, Christian",shelf:true,
   blurb:"Seven tracks built around Psalm 150: drums, timbrel and everything that has breath.",
   cover:"store-art/psalm-150-sessions.jpg",art:{seed:8,hue:40},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Timbrel",f:"ps-01-timbrel.m4a",len:"6:25",price:"",buy:""},
    {t:"Every Drum",f:"ps-02-every-drum.m4a",len:"5:11",price:"",buy:""},
    {t:"Morning Song",f:"ps-03-morning-song.m4a",len:"4:13",price:"",buy:""},
    {t:"Upper Room",f:"ps-04-upper-room.m4a",len:"4:09",price:"",buy:""},
    {t:"One Line",f:"ps-05-one-line.m4a",len:"5:09",price:"",buy:""},
    {t:"Rise",f:"ps-06-rise.m4a",len:"6:08",price:"",buy:""},
    {t:"Everything That Has Breath",f:"ps-07-everything-that-has-breath.m4a",len:"3:31",price:"",buy:""}
   ]},
  {id:"equations",title:"Equations of Light",kind:"Album",year:"2026",genre:"Electronic, Dance",shelf:true,
   blurb:"Seven tracks named for the equations behind them, from heat and waves to quantum.",
   cover:"store-art/equations-of-light.jpg",art:{seed:9,hue:80},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Heat",f:"eol-01-heat.m4a",len:"6:13",price:"",buy:""},
    {t:"Wave",f:"eol-02-wave.m4a",len:"6:13",price:"",buy:""},
    {t:"Swirl",f:"eol-03-swirl.m4a",len:"5:26",price:"",buy:""},
    {t:"Burgers",f:"eol-04-burgers.m4a",len:"5:26",price:"",buy:""},
    {t:"Chemical",f:"eol-05-chemical.m4a",len:"5:40",price:"",buy:""},
    {t:"Soliton",f:"eol-06-soliton.m4a",len:"5:35",price:"",buy:""},
    {t:"Quantum",f:"eol-07-quantum.m4a",len:"5:35",price:"",buy:""}
   ]},
  {id:"basstestimony",title:"Bass Testimony",kind:"EP",year:"2026",genre:"Electronic, Christian",shelf:true,
   blurb:"Six bass tracks, three minutes each.",
   cover:"store-art/bass-testimony.jpg",art:{seed:0,hue:120},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Valley",f:"bt-01-valley.m4a",len:"3:00",price:"",buy:""},
    {t:"Chains Off",f:"bt-02-chains-off.m4a",len:"3:00",price:"",buy:""},
    {t:"Lightning",f:"bt-03-lightning.m4a",len:"3:00",price:"",buy:""},
    {t:"Holy Ground",f:"bt-04-holy-ground.m4a",len:"3:00",price:"",buy:""},
    {t:"Weight",f:"bt-05-weight.m4a",len:"3:00",price:"",buy:""},
    {t:"Home",f:"bt-06-home.m4a",len:"3:00",price:"",buy:""}
   ]},
  {id:"breakbeat",title:"Breakbeat Revival",kind:"EP",year:"2026",genre:"Electronic, Christian",shelf:true,
   blurb:"Five breakbeat tracks.",
   cover:"store-art/breakbeat-revival.jpg",art:{seed:1,hue:160},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Two Step",f:"br-01-two-step.m4a",len:"3:55",price:"",buy:""},
    {t:"Breaks of Dawn",f:"br-02-breaks-of-dawn.m4a",len:"3:59",price:"",buy:""},
    {t:"Jericho",f:"br-03-jericho.m4a",len:"3:31",price:"",buy:""},
    {t:"Living Water",f:"br-04-living-water.m4a",len:"4:04",price:"",buy:""},
    {t:"Run the Race",f:"br-05-run-the-race.m4a",len:"3:42",price:"",buy:""}
   ]},
  {id:"stillpoint",title:"Still Point",kind:"Album",year:"2026",genre:"Math Beats mood: Relax",shelf:true,
   blurb:"Seven calm tracks with piano, for winding down.",
   cover:"store-art/still-point.jpg",art:{seed:2,hue:200},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Fixed Point",f:"sp-01-fixed-point.m4a",len:"4:00",price:"",buy:""},
    {t:"Slow Orbit",f:"sp-02-slow-orbit.m4a",len:"3:48",price:"",buy:""},
    {t:"Quiet Limit",f:"sp-03-quiet-limit.m4a",len:"4:07",price:"",buy:""},
    {t:"Soft Integral",f:"sp-04-soft-integral.m4a",len:"3:36",price:"",buy:""},
    {t:"Harmonic Rest",f:"sp-05-harmonic-rest.m4a",len:"3:54",price:"",buy:""},
    {t:"Long Exhale",f:"sp-06-long-exhale.m4a",len:"4:15",price:"",buy:""},
    {t:"Still Point",f:"sp-07-still-point.m4a",len:"4:22",price:"",buy:""}
   ]},
  {id:"risingsequence",title:"Rising Sequence",kind:"Album",year:"2026",genre:"Math Beats mood: Inspired",shelf:true,
   blurb:"Seven tracks that build and lift, with piano.",
   cover:"store-art/rising-sequence.jpg",art:{seed:3,hue:240},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Origin",f:"rs-01-origin.m4a",len:"3:53",price:"",buy:""},
    {t:"Rising Sequence",f:"rs-02-rising-sequence.m4a",len:"3:49",price:"",buy:""},
    {t:"Infinite Sum",f:"rs-03-infinite-sum.m4a",len:"3:45",price:"",buy:""},
    {t:"Unbounded",f:"rs-04-unbounded.m4a",len:"3:53",price:"",buy:""},
    {t:"Lift Coefficient",f:"rs-05-lift-coefficient.m4a",len:"3:49",price:"",buy:""},
    {t:"Upper Bound",f:"rs-06-upper-bound.m4a",len:"3:56",price:"",buy:""},
    {t:"Higher Order",f:"rs-07-higher-order.m4a",len:"4:00",price:"",buy:""}
   ]},
  {id:"momentum",title:"Momentum",kind:"Album",year:"2026",genre:"Math Beats mood: Get Going",shelf:true,
   blurb:"Seven driving tracks with piano, for getting moving.",
   cover:"store-art/momentum.jpg",art:{seed:4,hue:280},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Initial Velocity",f:"mo-01-initial-velocity.m4a",len:"4:00",price:"",buy:""},
    {t:"Escape Velocity",f:"mo-02-escape-velocity.m4a",len:"3:57",price:"",buy:""},
    {t:"Acceleration",f:"mo-03-acceleration.m4a",len:"4:00",price:"",buy:""},
    {t:"Forward Difference",f:"mo-04-forward-difference.m4a",len:"4:04",price:"",buy:""},
    {t:"Kinetic",f:"mo-05-kinetic.m4a",len:"3:53",price:"",buy:""},
    {t:"Torque",f:"mo-06-torque.m4a",len:"4:00",price:"",buy:""},
    {t:"Momentum",f:"mo-07-momentum.m4a",len:"3:57",price:"",buy:""}
   ]},
  {id:"groundstate",title:"Ground State",kind:"Album",year:"2026",genre:"Math Beats mood: Grounded",shelf:true,
   blurb:"Seven steady tracks with piano, for feeling grounded.",
   cover:"store-art/ground-state.jpg",art:{seed:5,hue:320},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Ground State",f:"gs-01-ground-state.m4a",len:"4:00",price:"",buy:""},
    {t:"Base Case",f:"gs-02-base-case.m4a",len:"3:51",price:"",buy:""},
    {t:"Small Numbers",f:"gs-03-small-numbers.m4a",len:"4:05",price:"",buy:""},
    {t:"Unit Circle",f:"gs-04-unit-circle.m4a",len:"3:55",price:"",buy:""},
    {t:"Common Denominator",f:"gs-05-common-denominator.m4a",len:"3:46",price:"",buy:""},
    {t:"Zero Point",f:"gs-06-zero-point.m4a",len:"4:11",price:"",buy:""},
    {t:"Rest Mass",f:"gs-07-rest-mass.m4a",len:"4:16",price:"",buy:""}
   ]}
 ]
};
