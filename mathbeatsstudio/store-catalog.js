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
 tagline:"Music Catalog · Music made in Math Beats Studio",
 /* "full" plays whole tracks. A number, like 60, plays only that many seconds of each track as a preview. */
 listen:"full",
 albums:[
  {id:"steady",title:"Steady State",kind:"Album",year:"2026",genre:"Focus EDM",
   blurb:"Eight original focus tracks, 96 to 128 BPM, built on math ideas from prime numbers to Euler.",
   art:{seed:0,hue:200},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Prime Pulse",f:"ss-01-prime-pulse.m4a",len:"3:45",price:"",buy:"",h:"A CeeDaBU original, inspired by prime numbers, the numbers that divide only by 1 and themselves, like 2, 3, 5 and 7. About 2,300 years ago in Greece, Euclid proved there is no largest prime: the list never ends."},
    {t:"Golden Ratio Drive",f:"ss-02-golden-ratio-drive.m4a",len:"3:38",price:"",buy:"",h:"A CeeDaBU original, inspired by the golden ratio, about 1.618. Euclid described it around 300 BC as a way to cut a line so the whole is to the long part as the long part is to the short part. Divide a Fibonacci number by the one before it and you get closer and closer to it."},
    {t:"Fourier Lanes",f:"ss-03-fourier-lanes.m4a",len:"3:36",price:"",buy:"",h:"A CeeDaBU original, inspired by Joseph Fourier, the French mathematician who showed that complicated waves can be built by adding simple ones together. He published the idea in 1822 in his book on heat. The moving bars on a music equalizer come from it."},
    {t:"Heat Equation",f:"ss-04-heat-equation.m4a",len:"4:30",price:"",buy:"",h:"A CeeDaBU original, inspired by the heat equation, the rule for how warmth spreads through something solid, like a metal bar warmed at one end. Joseph Fourier worked it out and published his full theory of heat in Paris in 1822."},
    {t:"Fibonacci Steps",f:"ss-05-fibonacci-steps.m4a",len:"3:30",price:"",buy:"",h:"A CeeDaBU original, inspired by the Fibonacci numbers: 1, 1, 2, 3, 5, 8, 13, each one the sum of the two before it. Leonardo of Pisa, called Fibonacci, used them in a puzzle about rabbits in his 1202 book Liber Abaci. The same book helped bring the digits 0 to 9 into use in Europe."},
    {t:"Standing Wave",f:"ss-06-standing-wave.m4a",len:"3:41",price:"",buy:"",h:"A CeeDaBU original, inspired by standing waves, which seem to stand still while they shake, like a plucked guitar string. In 1787 Ernst Chladni sprinkled sand on metal plates and played them with a violin bow, and the sand gathered along the lines that stayed still."},
    {t:"Euler's Night",f:"ss-07-eulers-night.m4a",len:"4:06",price:"",buy:"",h:"A CeeDaBU original, named for Leonhard Euler, the Swiss mathematician of the 1700s who wrote more mathematics than almost anyone in history. His famous formula ties together e, i and pi: e to the power i pi, plus 1, equals 0. He lost most of his sight later in life and kept working anyway."},
    {t:"Steady State",f:"ss-08-steady-state.m4a",len:"4:42",price:"",buy:"",h:"A CeeDaBU original, named for a steady state, when something keeps flowing but its overall pattern stops changing, like a river holding the same level. It is where the heat equation settles once warming and cooling balance out."}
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
  {id:"carolremix",title:"Carol Remixes",kind:"EP",year:"2026",genre:"Hardcore, Drum and Bass, Christmas",shelf:"Carols and Classics",
   blurb:"Six carol remixes: three hardcore, two drum and bass, and a soft Silent Night to close.",
   cover:"store-art/carol-remixes.jpg",art:{seed:2,hue:0},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Amazing Grace (Hardcore Mix)",f:"cr-01-amazing-grace-hardcore-mix.m4a",len:"2:16",price:"",buy:"",h:"John Newton wrote the words of Amazing Grace. In March 1748, as a young sailor, he survived a violent storm at sea, a night he later marked as the start of his faith. He went on to become a minister and spoke out against the slave trade he had once worked in."},
    {t:"Silent Night (Hardcore Mix)",f:"cr-02-silent-night-hardcore-mix.m4a",len:"3:24",price:"",buy:"",h:"Joseph Mohr, a young priest, wrote the words of Silent Night in 1816 in Mariapfarr, Austria. Two years later, on Christmas Eve 1818 in Oberndorf, his friend Franz Xaver Gruber set them to music, and the two sang it for the first time with a guitar."},
    {t:"The First Noel (Hardcore Mix)",f:"cr-03-the-first-noel-hardcore-mix.m4a",len:"3:18",price:"",buy:"",h:"The First Noel is a traditional English carol. Noel comes from an old French word, a happy shout at Christmas. William Sandys printed the carol in 1833, and the tune most people sing today comes from John Stainer's book of 1868."},
    {t:"Deck the Halls (Drum and Bass Hard Mix)",f:"cr-04-deck-the-halls-drum-and-bass-hard-mix.m4a",len:"2:26",price:"",buy:"",h:"The tune comes from Nos Galan, an old Welsh song for New Year's Eve that goes back to at least the 1700s. Scottish musician Thomas Oliphant wrote the English words in 1862. The fa la la lines are happy sounds with no meaning, just for singing."},
    {t:"Deck the Halls (Drum and Bass Low Key Mix)",f:"cr-05-deck-the-halls-drum-and-bass-low-key-mix.m4a",len:"2:31",price:"",buy:"",h:"When Thomas Oliphant wrote the English words in 1862, one line went: Fill the mead cup, drain the barrel. Later songbooks changed it to the line most people sing now: Don we now our gay apparel. The tune itself is the old Welsh New Year's song Nos Galan."},
    {t:"Silent Night (Snowfall Mix)",f:"cs2-15-silent-night-snowfall.m4a",len:"2:52",price:"",buy:"",h:"On Christmas Eve 1914, during the First World War, soldiers on both sides of the Western Front sang Silent Night across the trenches, and in places a short truce followed. In 2011 Austria added the carol to its list of living cultural heritage."}
   ]},
  {id:"classics",title:"Classics (Beat Versions)",kind:"Album",year:"2026",genre:"EDM, Classical",shelf:"Carols and Classics",
   blurb:"Eight famous classical tunes, from Greensleeves to The Nutcracker, each on a new beat.",
   cover:"store-art/classics-beat-versions.jpg",art:{seed:4,hue:230},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Greensleeves (Landler Beat)",f:"cs2-03-greensleeves.m4a",len:"2:27",price:"",buy:"",h:"Greensleeves is an English folk song first registered in London in 1580, and Shakespeare mentions it in The Merry Wives of Windsor. A legend says Henry VIII wrote it, but there's no evidence. In 1865 William Chatterton Dix set new Christmas words to it: What Child Is This?"},
    {t:"Canon in D (Synthwave Beat)",f:"cs2-01-canon-in-d.m4a",len:"4:53",price:"",buy:"",h:"Johann Pachelbel, a German organist, wrote this canon in the late 1600s for three violins over a bass line of eight notes that repeats 28 times. It sat forgotten for about 200 years, was first published in 1919, and became famous after a 1968 recording."},
    {t:"Eine kleine Nachtmusik (Garage Beat)",f:"cl-04-eine-kleine-nachtmusik-garage-beat.m4a",len:"1:42",price:"",buy:"",h:"Wolfgang Amadeus Mozart finished Eine kleine Nachtmusik in Vienna in August 1787. The name means a little night music. It is a serenade, music made to be played in the evening, and it was not published until about 1827, decades after he died."},
    {t:"Auld Lang Syne (Ballad Beat)",f:"cl-01-auld-lang-syne-ballad-beat.m4a",len:"2:57",price:"",buy:"",h:"Auld Lang Syne is an old Scottish song. Robert Burns sent the words to a songbook in 1788, and they were printed with the tune most people sing today in 1799. The title means for old times' sake, and people sing it as the New Year begins."},
    {t:"Fifth Symphony (Melodic Dubstep Beat)",f:"cl-05-fifth-symphony-melodic-dubstep-beat.m4a",len:"1:37",price:"",buy:"",h:"Beethoven's Fifth Symphony opens with four famous notes: short, short, short, long. It was first played on December 22, 1808, in Vienna, at a concert that ran about four hours in a cold hall."},
    {t:"Für Elise (Melodic Techno Beat)",f:"cs2-04-fur-elise.m4a",len:"1:33",price:"",buy:"",h:"Beethoven wrote this short piano piece in 1810, but it wasn't published until 1867, forty years after he died. Nobody knows for sure who Elise was. One idea is that the name was misread from his handwriting and it was meant for his student Therese Malfatti."},
    {t:"Ode to Joy (Trance Beat)",f:"cs2-02-ode-to-joy.m4a",len:"1:38",price:"",buy:"",h:"Ode to Joy is the finale of Beethoven's Ninth Symphony, first played in Vienna on May 7, 1824. Beethoven was almost completely deaf when he wrote it. The words come from Friedrich Schiller's 1785 poem, and the tune is now the anthem of Europe."},
    {t:"Dance of the Sugar Plum Fairy (Future Bass Beat)",f:"cl-03-dance-of-the-sugar-plum-fairy-future-bass-beat.m4a",len:"2:04",price:"",buy:"",h:"Pyotr Ilyich Tchaikovsky wrote this dance for the ballet The Nutcracker, first staged in St. Petersburg, Russia, in December 1892. He used a new instrument he had found in Paris, the celesta, which sounds like tiny bells."}
   ]},
  {id:"holiday",title:"Holiday Carols (Beat Versions)",kind:"Album",year:"2026",genre:"EDM, Christmas, Hanukkah",shelf:"Carols and Classics",
   blurb:"Nineteen carols and holiday songs, each in its own dance style.",
   cover:"store-art/holiday-carols-beat-versions.jpg",art:{seed:6,hue:10},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Amazing Grace (Worship Beat)",f:"cs2-05-amazing-grace.m4a",len:"3:05",price:"",buy:"",h:"John Newton, a former slave-ship captain who turned against the trade and became a minister, wrote these words for a New Year's sermon in 1773. They were published in 1779. The tune we sing today, called New Britain, was paired with the words in 1835."},
    {t:"Angels We Have Heard on High (Tribal House Beat)",f:"hc-02-angels-we-have-heard-on-high-tribal-house-beat.m4a",len:"2:05",price:"",buy:"",h:"This is a French carol, Les Anges dans nos campagnes, the angels in our fields. It was printed in France in 1842, and James Chadwick wrote the English words in 1862. The long Gloria is fun to sing in one breath."},
    {t:"Away in a Manger (New Age Beat)",f:"hc-03-away-in-a-manger-new-age-beat.m4a",len:"2:24",price:"",buy:"",h:"The words of Away in a Manger were first printed in 1885 in Philadelphia, in a book for Lutheran Sunday schools. James R. Murray wrote this tune, called Mueller, in 1887. An old story says Martin Luther wrote the words, but there is no proof of that."},
    {t:"Deck the Halls (Moombahton Beat)",f:"cs2-08-deck-the-halls.m4a",len:"2:12",price:"",buy:"",h:"The tune comes from Nos Galan, an old Welsh song for New Year's Eve that goes back to at least the 1700s. The fa la la lines echo the harp parts it was danced to. Scottish musician Thomas Oliphant wrote the English words in 1862."},
    {t:"God Rest You Merry Gentlemen (Trap Beat)",f:"hc-05-god-rest-you-merry-gentlemen-trap-beat.m4a",len:"1:52",price:"",buy:"",h:"This English carol was sold on printed song sheets in the 1700s. God rest you merry once meant may God keep you happy. In Charles Dickens's A Christmas Carol of 1843, a boy starts singing it at Scrooge's keyhole, and Scrooge chases him away."},
    {t:"Hark the Herald Angels Sing (Orchestral EDM Beat)",f:"hc-06-hark-the-herald-angels-sing-orchestral-edm-beat.m4a",len:"2:08",price:"",buy:"",h:"Charles Wesley wrote these words in 1739. The tune is by Felix Mendelssohn, from 1840, written to celebrate the printing press. In 1855 W. H. Cummings put the words and tune together, and that is the version sung today."},
    {t:"Jingle Bells (Happy Hardcore Beat)",f:"cs2-07-jingle-bells.m4a",len:"2:27",price:"",buy:"",h:"James Lord Pierpont published this in 1857 as One Horse Open Sleigh, a song about sleigh racing that never mentions Christmas. In December 1965 the Gemini 6 astronauts played it on a harmonica and bells, making it the first song played in space."},
    {t:"Jolly Old Saint Nicholas (House Beat)",f:"hc-08-jolly-old-saint-nicholas-house-beat.m4a",len:"1:33",price:"",buy:"",h:"This is an American Christmas song from the 1800s. In it, a child leans close and whispers to Saint Nicholas, asking him not to tell a single soul what each brother and sister hopes to get: skates for Johnny, a sled for Susy."},
    {t:"Joy to the World (Big Room Beat)",f:"cs2-06-joy-to-the-world.m4a",len:"2:02",price:"",buy:"",h:"Isaac Watts wrote these words in 1719 as a retelling of Psalm 98, and they weren't meant as a Christmas song. Lowell Mason arranged the tune we know in 1839. It's now one of the most published Christmas hymns in North America."},
    {t:"Maoz Tzur (Symphonic Beat)",f:"hc-10-maoz-tzur-symphonic-beat.m4a",len:"3:02",price:"",buy:"",h:"Ma'oz Tzur, Rock of Ages, is a Hanukkah hymn sung after the candles are lit. The Hebrew poem dates from the Middle Ages, and the Ashkenazi melody most families sing is a traditional tune from about the 1400s."},
    {t:"O Christmas Tree (Bell Beat)",f:"hc-11-o-christmas-tree-bell-beat.m4a",len:"1:30",price:"",buy:"",h:"O Tannenbaum is a German folk tune. Ernst Anschütz, a teacher in Leipzig, wrote the best known words in 1824. A Tannenbaum is a fir tree, which stays green all winter."},
    {t:"O Come All Ye Faithful (Progressive House Beat)",f:"hc-12-o-come-all-ye-faithful-progressive-house-beat.m4a",len:"2:11",price:"",buy:"",h:"This carol began in Latin as Adeste Fideles. John Francis Wade, an English Catholic who copied music by hand in France, wrote it out in 1751. Frederick Oakeley's English words, O come all ye faithful, date from 1841."},
    {t:"Oy Chanukah (Tech House Beat)",f:"hc-13-oy-chanukah-tech-house-beat.m4a",len:"4:01",price:"",buy:"",h:"Oy Chanukah is a Yiddish Hanukkah song. Mordkhe Rivesman's words were printed in 1912. It is about the holiday's candles, latkes and spinning the dreidel."},
    {t:"Shchedryk the Bell Carol (Psytrance Beat)",f:"hc-14-shchedryk-the-bell-carol-psytrance-beat.m4a",len:"1:35",price:"",buy:"",h:"Mykola Leontovych of Ukraine made Shchedryk from an old New Year folk chant about a swallow bringing good luck to a family. It was first sung in Kyiv in 1916. In 1922 the Ukrainian National Chorus sang it in New York, and it later became known in English as Carol of the Bells."},
    {t:"Silent Night (Deep House Beat)",f:"cs2-14-silent-night.m4a",len:"2:38",price:"",buy:"",h:"Silent Night was first sung on Christmas Eve 1818 in St. Nicholas Church in Oberndorf, Austria. Joseph Mohr wrote the words and Franz Xaver Gruber wrote the music, played that night on a guitar. It has since been translated into hundreds of languages."},
    {t:"The First Noel (Breaks Beat)",f:"hc-16-the-first-noel-breaks-beat.m4a",len:"2:29",price:"",buy:"",h:"Noel comes from an old French word, a happy shout at Christmas, and the English poet Geoffrey Chaucer used it around 1395. The oldest written copy of a First Noel tune is from about 1816 and is kept in Cornwall, in the far west of England."},
    {t:"The Holly and the Ivy (Afro House Beat)",f:"hc-17-the-holly-and-the-ivy-afro-house-beat.m4a",len:"1:51",price:"",buy:"",h:"This is an English carol. Cecil Sharp, who collected folk songs, wrote the tune down from a singer in the village of Chipping Campden and printed it in 1911. Holly and ivy stay green all winter, so people brought them indoors at Christmas."},
    {t:"Up on the Housetop (Jungle Beat)",f:"hc-18-up-on-the-housetop-jungle-beat.m4a",len:"1:45",price:"",buy:"",h:"Benjamin R. Hanby of Ohio wrote Up on the Housetop in 1864. It is one of the first songs about Santa Claus landing on a roof with his reindeer and coming down the chimney."},
    {t:"We Three Kings (Techno Beat)",f:"hc-19-we-three-kings-techno-beat.m4a",len:"3:13",price:"",buy:"",h:"John Henry Hopkins Jr. wrote both the words and the tune of We Three Kings in 1857, for a Christmas pageant in New York. It tells of the wise men from the East and their gifts of gold, frankincense and myrrh."}
   ]},
  {id:"nordic",title:"Nordic and Old World Carols",kind:"Album",year:"2026",genre:"Folk EDM, Christmas",shelf:"Carols and Classics",
   blurb:"Eleven old carols and dances from Sweden, Norway, Finland and beyond, oldest first.",
   cover:"store-art/nordic-and-old-world-carols.jpg",art:{seed:8,hue:150},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"In dulci jubilo (Old World Mix)",f:"no-02-in-dulci-jubilo-old-world-mix.m4a",len:"3:22",price:"",buy:"",h:"In dulci jubilo is Latin for in sweet joy. The words were written in Germany around 1328, and an old story says a monk named Heinrich Seuse heard angels sing it and joined their dance. The song mixes Latin and German, and it was first printed in 1533."},
    {t:"Tempus adest floridum (Piae Cantiones Mix)",f:"no-10-tempus-adest-floridum-piae-cantiones-mix.m4a",len:"2:18",price:"",buy:"",h:"Tempus adest floridum means the time of flowers is here. It began as a spring song in Piae Cantiones, a book of 74 songs for the cathedral school in Turku, Finland, printed in 1582. In 1853 John Mason Neale put new words to the tune: Good King Wenceslas."},
    {t:"Hosianna (Advent Procession Mix)",f:"no-01-hosianna-advent-procession-mix.m4a",len:"4:52",price:"",buy:"",h:"Georg Joseph Vogler, a German composer who came to Stockholm in 1786 to work at the royal court, wrote this melody around 1795. The words come from Matthew 21, where the crowd greets Jesus with palm branches. Sweden and Finland sing it on the first Sunday of Advent."},
    {t:"Polska from Norrbotten 1814 (Nordic Mix)",f:"no-07-polska-from-norrbotten-1814-nordic-mix.m4a",len:"2:09",price:"",buy:"",h:"This is a polska from Norrbotten, far in the north of Sweden. The polska is an old dance in three beats where couples spin together. This tune was printed in 1814 in Traditions of Swedish Folk Dances, a book that saved village fiddle tunes."},
    {t:"The First Noel (Old Style Mix)",f:"no-11-the-first-noel-old-style-mix.m4a",len:"2:53",price:"",buy:"",h:"The First Noel is an English carol. William Sandys printed it in 1833, and the tune most people sing today comes from John Stainer's book of 1868. This old style version keeps it plain and simple."},
    {t:"Sankta Lucia (Candlelight Mix)",f:"no-08-sankta-lucia-candlelight-mix.m4a",len:"5:12",price:"",buy:"",h:"The melody comes from Naples, Italy, where Teodoro Cottrau published Santa Lucia in 1849, a boat song about the harbor. In Sweden it got new words about light in the darkness. On December 13, Lucia leads a procession in a white gown with candles in her crown."},
    {t:"Jeg er så glad hver julekveld (Nordic Waltz Mix)",f:"no-04-jeg-er-saa-glad-hver-julekveld-nordic-waltz-mix.m4a",len:"4:34",price:"",buy:"",h:"This is a Norwegian Christmas carol. Marie Wexelsen wrote the words in 1859, and Peder Knudsen wrote the melody that same year. In Norway many families sing it as they walk around the Christmas tree on Christmas Eve."},
    {t:"In the Hall of the Mountain King (Nordic Mix)",f:"no-03-in-the-hall-of-the-mountain-king-nordic-mix.m4a",len:"1:46",price:"",buy:"",h:"Edvard Grieg of Norway wrote this in 1875 for Henrik Ibsen's play Peer Gynt. Peer sneaks into the hall of the troll king, deep inside the mountain. The music starts quiet and slow, like tiptoeing, then gets louder and faster as the trolls chase him."},
    {t:"Taivas on sininen ja valkoinen (Nordic Mix)",f:"no-09-taivas-on-sininen-ja-valkoinen-nordic-mix.m4a",len:"2:15",price:"",buy:"",h:"This is a Finnish folk song. Its name means the sky is blue and white, the same colors as the flag of Finland. Nobody knows who first made it; people taught it to each other by singing. Finland was part of Sweden for hundreds of years, so the two share many old songs."},
    {t:"Nu är det jul igen (Ring Dance Mix)",f:"no-06-nu-ar-det-jul-igen-ring-dance-mix.m4a",len:"3:16",price:"",buy:"",h:"Nu är det jul igen means now it is Christmas again. Nobody knows who wrote this old Swedish song. Families hold hands and dance in a ring around the tree, and the words joke that Christmas lasts until Easter, then correct themselves: Lent comes in between."},
    {t:"Midwinter Sun (Polska Mix)",f:"cs2-13-midwinter-sun.m4a",len:"2:09",price:"",buy:"",h:"A CeeDaBU original in the style of the polska, a Nordic folk dance in three beats that came to Sweden around the 1600s. Midwinter is the solstice around December 21, the shortest day. In the far north the sun doesn't rise at all for weeks."}
   ]},
  {id:"wintereq",title:"Winter Equations (Beat Versions)",kind:"EP",year:"2026",genre:"EDM, Holiday",shelf:"Carols and Classics",
   blurb:"Five CeeDaBU winter originals in new beat versions.",
   cover:"store-art/winter-equations-beat-versions.jpg",art:{seed:1,hue:190},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Lantern Parade (Garage Beat)",f:"cs2-12-lantern-parade.m4a",len:"2:26",price:"",buy:"",h:"A CeeDaBU original, inspired by the Lantern Festival on the 15th day of the Lunar New Year, the first full moon of the year. Families hang and carry lanterns and solve riddles written on them, a custom that goes back about 2,000 years."},
    {t:"Reindeer Run (Hardstyle Beat)",f:"cs2-09-reindeer-run.m4a",len:"2:09",price:"",buy:"",h:"A CeeDaBU original, and not Rudolph. Reindeer are the only deer where both males and females grow antlers. In the far north of Norway, Sweden and Finland, the Sámi people have herded reindeer for hundreds of years."},
    {t:"Seven Lights (Mood Trap Beat)",f:"cs2-11-seven-lights.m4a",len:"2:18",price:"",buy:"",h:"A CeeDaBU original, inspired by Kwanzaa, created in 1966 by Maulana Karenga and celebrated from December 26 to January 1. Each night one of seven candles is lit on the kinara, one for each of its seven principles, such as unity and faith."},
    {t:"Spinning Top (Happy Hardcore Beat)",f:"cs2-10-spinning-top.m4a",len:"1:54",price:"",buy:"",h:"A CeeDaBU original, inspired by the dreidel, the four-sided top spun during the eight nights of Hanukkah. Its Hebrew letters nun, gimel, hei and shin stand for a great miracle happened there. In Israel the last letter is pe, for here."},
    {t:"Midwinter Sun (Polska Mix)",f:"cs2-13-midwinter-sun.m4a",len:"2:09",price:"",buy:"",h:"A CeeDaBU original in the style of the polska, a Nordic folk dance in three beats that came to Sweden around the 1600s. Midwinter is the solstice around December 21, the shortest day. In the far north the sun doesn't rise at all for weeks."}
   ]},
  {id:"fivedoors",title:"Five Doors",kind:"EP",year:"2026",genre:"Electronic, Christian",shelf:true,
   blurb:"Five tracks, from calm water to a 140 BPM finish.",
   cover:"store-art/five-doors.jpg",art:{seed:7,hue:0},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Still Water",f:"fd-01-still-water.m4a",len:"4:23",price:"",buy:"",h:"A CeeDaBU original, with a hook from Psalm 23:2 from the King James Bible of 1611: He leadeth me beside the still waters. Psalm 23, The Lord is my shepherd, is one of the best known passages in the Bible and is credited to King David."},
    {t:"Neon Shepherd",f:"fd-02-neon-shepherd.m4a",len:"3:51",price:"",buy:"",h:"A CeeDaBU original, inspired by the shepherd in Psalm 23 and in John 10, where Jesus says his sheep follow him because they know his voice."},
    {t:"Fuego Santo",f:"fd-03-fuego-santo.m4a",len:"2:51",price:"",buy:"",h:"A CeeDaBU original, with a Spanish and English hook about holy fire. In Acts 2, on the day of Pentecost, tongues like fire rest on the disciples."},
    {t:"Open Door",f:"fd-04-open-door.m4a",len:"4:13",price:"",buy:""},
    {t:"Breakthrough at 140",f:"fd-05-breakthrough-at-140.m4a",len:"2:46",price:"",buy:""}
   ]},
  {id:"psalm150",title:"Psalm 150 Sessions",kind:"Album",year:"2026",genre:"Electronic, Christian",shelf:true,
   blurb:"Seven tracks built around Psalm 150: drums, timbrel and everything that has breath.",
   cover:"store-art/psalm-150-sessions.jpg",art:{seed:8,hue:40},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Timbrel",f:"ps-01-timbrel.m4a",len:"6:25",price:"",buy:"",h:"A CeeDaBU original, built on Psalm 150, the last of the 150 psalms in the Bible, which calls for praise with every instrument. A timbrel is a hand drum like a tambourine. In Exodus 15, Miriam leads the women with timbrels and dancing. The hook is Psalm 150:4 from the King James Bible of 1611."},
    {t:"Every Drum",f:"ps-02-every-drum.m4a",len:"4:25",price:"",buy:"",h:"A CeeDaBU original, built on Psalm 150, which names trumpet, psaltery, harp, timbrel, strings, organs and cymbals, nearly a whole band, and ends with everything that has breath."},
    {t:"Morning Song",f:"ps-03-morning-song.m4a",len:"4:12",price:"",buy:"",h:"A CeeDaBU original, with a hook from Lamentations 3:23 from the King James Bible of 1611: They are new every morning. The writer says it of God's mercies while mourning the fall of Jerusalem."},
    {t:"Upper Room",f:"ps-04-upper-room.m4a",len:"3:46",price:"",buy:"",h:"A CeeDaBU original, named for the upper room in Jerusalem where, in the Gospel of Mark, Jesus shares the Last Supper with his disciples. In Acts 1 the disciples gather in an upper room again to wait and pray."},
    {t:"One Line",f:"ps-05-one-line.m4a",len:"5:08",price:"",buy:"",h:"A CeeDaBU original, with a spoken line from Psalm 46:10 from the King James Bible of 1611: Be still, and know. Martin Luther's hymn A Mighty Fortress Is Our God, from about 1529, is based on Psalm 46."},
    {t:"Rise",f:"ps-06-rise.m4a",len:"6:07",price:"",buy:""},
    {t:"Everything That Has Breath",f:"ps-07-everything-that-has-breath.m4a",len:"3:09",price:"",buy:"",h:"A CeeDaBU original, with a hook from the very last verse of the Book of Psalms, Psalm 150:6 from the King James Bible of 1611: Let every thing that hath breath praise the Lord."}
   ]},
  {id:"equations",title:"Equations of Light",kind:"Album",year:"2026",genre:"Electronic, Dance",shelf:true,
   blurb:"Seven tracks named for the equations behind them, from heat and waves to quantum.",
   cover:"store-art/equations-of-light.jpg",art:{seed:9,hue:80},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Heat",f:"eol-01-heat.m4a",len:"5:19",price:"",buy:"",h:"The lead melody is played by the heat equation, the rule for how warmth spreads. Joseph Fourier published his theory of heat in Paris in 1822. The spoken line is Genesis 1:3 from the King James Bible of 1611: And God said, Let there be light."},
    {t:"Wave",f:"eol-02-wave.m4a",len:"6:12",price:"",buy:"",h:"The lead melody is played by the wave equation, the rule for how a vibrating string moves. The French mathematician Jean le Rond d'Alembert wrote it down in the 1740s while studying vibrating strings."},
    {t:"Swirl",f:"eol-03-swirl.m4a",len:"5:26",price:"",buy:"",h:"The lead melody is played by an equation of flowing fluid, the kind of math that describes swirling water and air. The main equations of fluid flow are named for Claude-Louis Navier and George Stokes, who worked them out in the 1800s."},
    {t:"Burgers",f:"eol-04-burgers.m4a",len:"5:25",price:"",buy:"",h:"The lead melody is played by Burgers' equation, a simple model of how a fast flow bunches up into sharp fronts, a bit like a traffic jam. It is named for the Dutch physicist Jan Burgers, who studied it in the 1940s."},
    {t:"Chemical",f:"eol-05-chemical.m4a",len:"4:51",price:"",buy:"",h:"The lead melody is played by the Gray-Scott model, which shows how two chemicals that react and spread can form spots and stripes. Peter Gray and Stephen Scott studied it in the 1980s, building on Alan Turing's 1952 idea that patterns like animal spots can come from chemistry."},
    {t:"Soliton",f:"eol-06-soliton.m4a",len:"5:35",price:"",buy:"",h:"The lead melody is played by the KdV equation, which describes a single wave that travels a long way without falling apart. In 1834 John Scott Russell followed such a wave on horseback along a canal near Edinburgh. In 1895 Korteweg and de Vries wrote the equation that explains it."},
    {t:"Quantum",f:"eol-07-quantum.m4a",len:"4:54",price:"",buy:"",h:"The lead melody is played by the Schrödinger equation, which describes how tiny particles like electrons behave as waves. The Austrian physicist Erwin Schrödinger published it in 1926."}
   ]},
  {id:"basstestimony",title:"Bass Testimony",kind:"EP",year:"2026",genre:"Electronic, Christian",shelf:true,
   blurb:"Six bass tracks, three minutes each.",
   cover:"store-art/bass-testimony.jpg",art:{seed:0,hue:120},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Valley",f:"bt-01-valley.m4a",len:"2:59",price:"",buy:"",h:"A CeeDaBU original, inspired by Psalm 23:4, which in the King James Bible reads: Yea, though I walk through the valley of the shadow of death, I will fear no evil."},
    {t:"Chains Off",f:"bt-02-chains-off.m4a",len:"2:39",price:"",buy:"",h:"A CeeDaBU original, inspired by Acts 16, where Paul and Silas sing hymns in prison at midnight, an earthquake shakes the doors open, and every prisoner's chains come loose."},
    {t:"Lightning",f:"bt-03-lightning.m4a",len:"3:00",price:"",buy:""},
    {t:"Holy Ground",f:"bt-04-holy-ground.m4a",len:"2:46",price:"",buy:"",h:"A CeeDaBU original, inspired by Exodus 3, where Moses meets God at a burning bush and is told to take off his shoes, for the place where he stands is holy ground."},
    {t:"Weight",f:"bt-05-weight.m4a",len:"2:59",price:"",buy:"",h:"A CeeDaBU original, inspired by Hebrews 12:1, which in the King James Bible says: let us lay aside every weight."},
    {t:"Home",f:"bt-06-home.m4a",len:"2:39",price:"",buy:""}
   ]},
  {id:"breakbeat",title:"Breakbeat Revival",kind:"EP",year:"2026",genre:"Electronic, Christian",shelf:true,
   blurb:"Five breakbeat tracks.",
   cover:"store-art/breakbeat-revival.jpg",art:{seed:1,hue:160},price:"",buy:"",amazon:"",spotify:"",apple:"",dir:"store-music/",
   tracks:[
    {t:"Two Step",f:"br-01-two-step.m4a",len:"3:40",price:"",buy:""},
    {t:"Breaks of Dawn",f:"br-02-breaks-of-dawn.m4a",len:"3:57",price:"",buy:"",h:"A CeeDaBU original, with a spoken line from Psalm 30:5 from the King James Bible of 1611: weeping may endure for a night, but joy cometh in the morning."},
    {t:"Jericho",f:"br-03-jericho.m4a",len:"2:50",price:"",buy:"",h:"A CeeDaBU original, inspired by Joshua 6, where the people march around the walls of Jericho for seven days, blow trumpets and shout, and the walls fall down."},
    {t:"Living Water",f:"br-04-living-water.m4a",len:"4:03",price:"",buy:"",h:"A CeeDaBU original, inspired by John 4, where Jesus meets a woman at a well in Samaria and tells her about living water."},
    {t:"Run the Race",f:"br-05-run-the-race.m4a",len:"3:42",price:"",buy:"",h:"A CeeDaBU original, with a hook from Hebrews 12:1 from the King James Bible of 1611: let us run with patience the race that is set before us."}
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
    {t:"Base Case",f:"gs-02-base-case.m4a",len:"1:01",price:"",buy:""},
    {t:"Small Numbers",f:"gs-03-small-numbers.m4a",len:"4:05",price:"",buy:""},
    {t:"Unit Circle",f:"gs-04-unit-circle.m4a",len:"3:56",price:"",buy:""},
    {t:"Common Denominator",f:"gs-05-common-denominator.m4a",len:"3:46",price:"",buy:""},
    {t:"Zero Point",f:"gs-06-zero-point.m4a",len:"4:11",price:"",buy:""},
    {t:"Rest Mass",f:"gs-07-rest-mass.m4a",len:"4:16",price:"",buy:""}
   ]}
 ]
};
