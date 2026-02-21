import { useState, useEffect, useRef } from "react";

// ============================================================
// NBA HOOPS IQ — The Ultimate Basketball Knowledge Experience
// FINAL: 100 players, 10 stat categories, 5 eras, 30+ quiz Qs
// ============================================================

const TEAMS = {
  ATL: { name: "Atlanta Hawks", color: "#E03A3E", accent: "#C1D32F" },
  BOS: { name: "Boston Celtics", color: "#007A33", accent: "#BA9653" },
  BKN: { name: "Brooklyn Nets", color: "#000000", accent: "#FFFFFF" },
  CHA: { name: "Charlotte Hornets", color: "#00788C", accent: "#1D1160" },
  CHI: { name: "Chicago Bulls", color: "#CE1141", accent: "#000000" },
  CLE: { name: "Cleveland Cavaliers", color: "#860038", accent: "#FDBB30" },
  DAL: { name: "Dallas Mavericks", color: "#00538C", accent: "#002B5E" },
  DEN: { name: "Denver Nuggets", color: "#0E2240", accent: "#FEC524" },
  DET: { name: "Detroit Pistons", color: "#006BB6", accent: "#ED174C" },
  GSW: { name: "Golden State Warriors", color: "#1D428A", accent: "#FFC72C" },
  HOU: { name: "Houston Rockets", color: "#CE1141", accent: "#C4CED4" },
  IND: { name: "Indiana Pacers", color: "#002D62", accent: "#FDBB30" },
  LAC: { name: "LA Clippers", color: "#C8102E", accent: "#1D428A" },
  LAL: { name: "Los Angeles Lakers", color: "#552583", accent: "#FDB927" },
  MEM: { name: "Memphis Grizzlies", color: "#5D76A9", accent: "#12173F" },
  MIA: { name: "Miami Heat", color: "#98002E", accent: "#F9A01B" },
  MIL: { name: "Milwaukee Bucks", color: "#00471B", accent: "#EEE1C6" },
  MIN: { name: "Minnesota Timberwolves", color: "#0C2340", accent: "#236192" },
  NOP: { name: "New Orleans Pelicans", color: "#0C2340", accent: "#C8102E" },
  NYK: { name: "New York Knicks", color: "#006BB6", accent: "#F58426" },
  OKC: { name: "Oklahoma City Thunder", color: "#007AC1", accent: "#EF6100" },
  ORL: { name: "Orlando Magic", color: "#0077C0", accent: "#C4CED4" },
  PHI: { name: "Philadelphia 76ers", color: "#006BB6", accent: "#ED174C" },
  PHX: { name: "Phoenix Suns", color: "#1D1160", accent: "#E56020" },
  POR: { name: "Portland Trail Blazers", color: "#E03A3E", accent: "#000000" },
  SAC: { name: "Sacramento Kings", color: "#5A2D81", accent: "#63727A" },
  SAS: { name: "San Antonio Spurs", color: "#C4CED4", accent: "#000000" },
  TOR: { name: "Toronto Raptors", color: "#CE1141", accent: "#753BBD" },
  UTA: { name: "Utah Jazz", color: "#002B5C", accent: "#00471B" },
  WAS: { name: "Washington Wizards", color: "#002B5C", accent: "#E31837" },
  SEA: { name: "Seattle SuperSonics", color: "#00653A", accent: "#FFC200" },
  VAN: { name: "Vancouver Grizzlies", color: "#00B2A9", accent: "#E43C40" },
};

// ═══════════════════════════════════════
//  100 PLAYERS — Career stats & awards
// ═══════════════════════════════════════
const PLAYERS = [
  // ── ALL-TIME SCORING LEGENDS ──
  { name: "Michael Jordan", team: "CHI", pos: "SG", years: "1984-2003", ppg: 30.1, rpg: 6.2, apg: 5.3, spg: 2.3, bpg: 0.8, championships: 6, mvps: 5, allNba: 11, allDefense: 9, dpoy: 1, img: "🐐", tag: "GOAT debate", story: "Won 6 Finals MVPs in 6 Finals appearances. Never needed a Game 7. The Flu Game. The Shot. The Shrug. His competitiveness was so legendary that teammates feared practice more than games. MJ didn't just dominate — he turned basketball into a global religion." },
  { name: "LeBron James", team: "LAL", pos: "SF", years: "2003-present", ppg: 27.1, rpg: 7.5, apg: 7.4, spg: 1.5, bpg: 0.8, championships: 4, mvps: 4, allNba: 20, allDefense: 6, dpoy: 0, img: "👑", tag: "The King", story: "The all-time leading scorer in NBA history. Came in at 18 with impossible expectations and exceeded them. His 2016 comeback from 3-1 against the 73-win Warriors — including The Block on Iguodala — is the greatest Finals performance ever. 20 All-NBA selections is absurd longevity." },
  { name: "Kareem Abdul-Jabbar", team: "LAL", pos: "C", years: "1969-1989", ppg: 24.6, rpg: 11.2, apg: 3.6, spg: 0.9, bpg: 2.6, championships: 6, mvps: 6, allNba: 15, allDefense: 11, dpoy: 0, img: "🪝", tag: "Skyhook", story: "His skyhook was literally unblockable. 6 MVPs (most ever), 15 All-NBA selections, productive at age 41. Held the scoring record for nearly 40 years. The DPOY award didn't exist for most of his career, but he'd have won several." },
  { name: "Wilt Chamberlain", team: "PHI", pos: "C", years: "1959-1973", ppg: 30.1, rpg: 22.9, apg: 4.4, spg: 0, bpg: 0, championships: 2, mvps: 4, allNba: 10, allDefense: 2, dpoy: 0, img: "💯", tag: "100-point game", story: "100 points in a single game. 50.4 PPG for a season. 48.5 MPG in a 48-minute game. Led the league in assists one year just to prove he could. His records are so absurd they read like typos. Steals and blocks weren't tracked for most of his career." },
  { name: "Kobe Bryant", team: "LAL", pos: "SG", years: "1996-2016", ppg: 25.0, rpg: 5.2, apg: 4.7, spg: 1.4, bpg: 0.5, championships: 5, mvps: 1, allNba: 15, allDefense: 12, dpoy: 0, img: "🐍", tag: "Mamba Mentality", story: "81 points against the Raptors. 12 All-Defensive selections (most ever for a guard). His final game — 60 points against Utah — was the most Hollywood ending imaginable. Mamba Mentality became a cultural phenomenon transcending sports." },
  { name: "Shaquille O'Neal", team: "LAL", pos: "C", years: "1992-2011", ppg: 23.7, rpg: 10.9, apg: 2.5, spg: 0.6, bpg: 2.3, championships: 4, mvps: 1, allNba: 14, allDefense: 3, dpoy: 0, img: "🦸", tag: "Diesel", story: "The most physically dominant player ever. Teams literally changed roster construction to stop him. The 2001 Lakers went 15-1 in the playoffs — the most dominant postseason run ever. Also a rapper, actor, and PhD holder." },
  { name: "Kevin Durant", team: "OKC", pos: "SF", years: "2007-present", ppg: 27.3, rpg: 7.0, apg: 4.4, spg: 1.1, bpg: 1.1, championships: 2, mvps: 1, allNba: 10, allDefense: 0, dpoy: 0, img: "🦎", tag: "Slim Reaper", story: "A 6'11\" player with a guard's handle and a shooter's touch. The most unguardable scorer since Jordan. Won 4 scoring titles. His move to Golden State was controversial but produced historically great basketball." },
  { name: "Tim Duncan", team: "SAS", pos: "PF", years: "1997-2016", ppg: 19.0, rpg: 10.8, apg: 3.0, spg: 0.7, bpg: 2.2, championships: 5, mvps: 2, allNba: 15, allDefense: 15, dpoy: 0, img: "🏦", tag: "Big Fundamental", story: "15 All-NBA AND 15 All-Defensive selections — the only player to achieve both. Won titles across three decades. His bank shot was automatic. The most 'boring' yet dominant player in history. Never got DPOY — a historic snub." },

  // ── POINT GUARD LEGENDS ──
  { name: "Magic Johnson", team: "LAL", pos: "PG", years: "1979-1996", ppg: 19.5, rpg: 7.2, apg: 11.2, spg: 1.9, bpg: 0.4, championships: 5, mvps: 3, allNba: 10, allDefense: 0, dpoy: 0, img: "✨", tag: "Showtime", story: "A 6'9\" point guard who played center in the Finals as a rookie — and won Finals MVP. Saved the NBA alongside Bird. Showtime Lakers were basketball's greatest show. His HIV announcement in 1991 changed sports and public health forever." },
  { name: "John Stockton", team: "UTA", pos: "PG", years: "1984-2003", ppg: 13.1, rpg: 2.7, apg: 10.5, spg: 2.2, bpg: 0.2, championships: 0, mvps: 0, allNba: 11, allDefense: 5, dpoy: 0, img: "📊", tag: "Unbreakable Records", story: "NBA records for assists (15,806) and steals (3,265) — not even close. The #2 in assists is 3,700+ behind. Wore short shorts until forced to stop. Never missed games. The ultimate lunch pail superstar." },
  { name: "Isiah Thomas", team: "DET", pos: "PG", years: "1981-1994", ppg: 19.2, rpg: 3.6, apg: 9.3, spg: 1.9, bpg: 0.3, championships: 2, mvps: 0, allNba: 5, allDefense: 0, dpoy: 0, img: "😈", tag: "Bad Boy Leader", story: "Led the Bad Boy Pistons to back-to-back championships by beating Jordan, Bird, and Magic. Scored 25 points in one quarter of a Finals game on a severely sprained ankle. Criminally left off the 1992 Dream Team due to Jordan's personal vendetta." },
  { name: "Steve Nash", team: "PHX", pos: "PG", years: "1996-2015", ppg: 14.3, rpg: 3.0, apg: 8.5, spg: 0.7, bpg: 0.1, championships: 0, mvps: 2, allNba: 7, allDefense: 0, dpoy: 0, img: "🇨🇦", tag: "Seven Seconds or Less", story: "A Canadian with floppy hair who won back-to-back MVPs by revolutionizing basketball. Shot 50-40-90 four times. His Phoenix Suns were the precursor to today's pace-and-space NBA. Never won a title — one of basketball's greatest injustices." },
  { name: "Jason Kidd", team: "BKN", pos: "PG", years: "1994-2013", ppg: 12.6, rpg: 6.3, apg: 8.7, spg: 1.9, bpg: 0.3, championships: 1, mvps: 0, allNba: 6, allDefense: 9, dpoy: 0, img: "🎮", tag: "Triple-Double Machine", story: "Second all-time in assists and steals. Transformed from scorer to pure facilitator. Led the Nets to back-to-back Finals. One of the best rebounding guards ever. His court vision was supernatural." },
  { name: "Chris Paul", team: "SAS", pos: "PG", years: "2005-present", ppg: 17.5, rpg: 4.5, apg: 9.4, spg: 2.1, bpg: 0.1, championships: 0, mvps: 0, allNba: 11, allDefense: 9, dpoy: 0, img: "🧠", tag: "Point God", story: "The Point God. 11 All-NBA and 9 All-Defensive as a point guard — absurd two-way dominance. Led the league in assists and steals multiple times. The best player to never win a championship for much of his career." },
  { name: "Gary Payton", team: "SEA", pos: "PG", years: "1990-2007", ppg: 16.3, rpg: 3.9, apg: 6.7, spg: 1.8, bpg: 0.2, championships: 1, mvps: 0, allNba: 9, allDefense: 9, dpoy: 1, img: "🧤", tag: "The Glove", story: "The ONLY point guard to ever win Defensive Player of the Year. His trash talk was legendary — he'd narrate defenders' failures as they happened. Defined the Sonics era alongside Kemp. Finally got his ring with the 2006 Heat at 37." },
  { name: "Oscar Robertson", team: "MIL", pos: "PG", years: "1960-1974", ppg: 25.7, rpg: 7.5, apg: 9.5, spg: 0, bpg: 0, championships: 1, mvps: 1, allNba: 11, allDefense: 0, dpoy: 0, img: "👔", tag: "The Big O", story: "Averaged a triple-double for an entire season in 1961-62: 30.8/12.5/11.4. Not matched until Westbrook 55 years later. Also won the landmark antitrust case that created modern free agency. Changed basketball on and off the court." },
  { name: "Bob Cousy", team: "BOS", pos: "PG", years: "1950-1970", ppg: 18.4, rpg: 5.2, apg: 7.5, spg: 0, bpg: 0, championships: 6, mvps: 1, allNba: 12, allDefense: 0, dpoy: 0, img: "🎩", tag: "Mr. Basketball", story: "Invented the behind-the-back dribble and no-look pass in the 1950s. 6 championships, 12 All-NBA selections. The first true showman point guard — Magic Johnson before Magic Johnson." },
  { name: "Russell Westbrook", team: "OKC", pos: "PG", years: "2008-present", ppg: 22.2, rpg: 7.4, apg: 8.5, spg: 1.6, bpg: 0.3, championships: 0, mvps: 1, allNba: 9, allDefense: 0, dpoy: 0, img: "⛈️", tag: "Mr. Triple-Double", story: "Broke Oscar Robertson's single-season triple-double record and then averaged a triple-double for four consecutive seasons. The most explosive, chaotic, and polarizing player of his generation." },
  { name: "Stephen Curry", team: "GSW", pos: "PG", years: "2009-present", ppg: 24.8, rpg: 4.7, apg: 6.4, spg: 1.4, bpg: 0.2, championships: 4, mvps: 2, allNba: 10, allDefense: 0, dpoy: 0, img: "🎯", tag: "Greatest Shooter Ever", story: "Broke basketball. Unanimous MVP in 2015-16. Teams now shoot 35+ threes per game because of him. All-time 3-point leader by a mile. He made the three-pointer THE weapon of the modern game." },
  { name: "Tony Parker", team: "SAS", pos: "PG", years: "2001-2019", ppg: 15.5, rpg: 2.7, apg: 5.6, spg: 0.7, bpg: 0.1, championships: 4, mvps: 0, allNba: 4, allDefense: 0, dpoy: 0, img: "🇫🇷", tag: "French Speedster", story: "The fastest player with the ball in his era. His teardrop floater was unstoppable. Won Finals MVP in 2007. Part of the greatest Big Three in Spurs history." },
  { name: "Walt Frazier", team: "NYK", pos: "PG", years: "1967-1980", ppg: 18.9, rpg: 5.9, apg: 6.1, spg: 0, bpg: 0, championships: 2, mvps: 0, allNba: 6, allDefense: 7, dpoy: 0, img: "🎷", tag: "Clyde", story: "The coolest player in NBA history. 7 All-Defensive selections. Led the Knicks to their only 2 championships. His Game 7 in the 1970 Finals (36/19/7) is one of the greatest single-game performances ever. Still rocks the best suits in broadcasting." },
  { name: "Nate Archibald", team: "BOS", pos: "PG", years: "1970-1984", ppg: 18.8, rpg: 2.3, apg: 7.4, spg: 1.1, bpg: 0.1, championships: 1, mvps: 0, allNba: 5, allDefense: 0, dpoy: 0, img: "🔑", tag: "Tiny", story: "The only player to lead the league in scoring AND assists in the same season (1972-73: 34.0 PPG, 11.4 APG). At 6'1\" and 160 lbs, he did what seemed impossible." },
  { name: "Fat Lever", team: "DEN", pos: "PG", years: "1982-1994", ppg: 13.9, rpg: 6.0, apg: 6.2, spg: 2.2, bpg: 0.2, championships: 0, mvps: 0, allNba: 1, allDefense: 0, dpoy: 0, img: "📈", tag: "Triple-Double Machine", story: "Real name Lafayette Lever. Averaged a near triple-double for the Nuggets. One of only a handful of guards to average 6+ rebounds. A deep-cut legend that stat nerds worship. The original Westbrook prototype." },
  { name: "Mark Price", team: "CLE", pos: "PG", years: "1986-1998", ppg: 15.2, rpg: 2.6, apg: 6.7, spg: 1.2, bpg: 0.1, championships: 0, mvps: 0, allNba: 3, allDefense: 0, dpoy: 0, img: "🎯", tag: "Free Throw King", story: "Shot 90.4% from the free throw line — one of the best ever. A 4-time All-Star who ran those 80s-90s Cavs with surgical precision. Steph Curry before Steph Curry." },
  { name: "Muggsy Bogues", team: "CHA", pos: "PG", years: "1987-2001", ppg: 7.7, rpg: 2.6, apg: 7.6, spg: 1.5, bpg: 0.1, championships: 0, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🐜", tag: "5'3\" Legend", story: "At 5'3\", the shortest player in NBA history. Blocked a Patrick Ewing shot. So fast and low defenders couldn't see the ball. 7.6 APG career average at five-foot-three is mind-bending." },
  { name: "Kyrie Irving", team: "DAL", pos: "PG", years: "2011-present", ppg: 23.6, rpg: 3.9, apg: 5.7, spg: 1.3, bpg: 0.3, championships: 1, mvps: 0, allNba: 4, allDefense: 0, dpoy: 0, img: "🌀", tag: "Uncle Drew", story: "Hit the most important shot in Cleveland sports history — a go-ahead three over Curry in Game 7 of the 2016 Finals. Has the most creative handle in NBA history. His finishing ability at the rim defies physics. Off-court controversy has overshadowed generational talent." },
  { name: "Luka Doncic", team: "DAL", pos: "PG", years: "2018-present", ppg: 28.7, rpg: 8.3, apg: 8.3, spg: 1.1, bpg: 0.4, championships: 0, mvps: 0, allNba: 6, allDefense: 0, dpoy: 0, img: "🧙", tag: "Luka Magic", story: "Won the EuroLeague MVP at 19 before being drafted. Already 6 All-NBA by 25. His step-back three and court vision are otherworldly. The most complete young player since LeBron. Led Dallas to the 2024 Finals." },

  // ── SHOOTING GUARDS & WINGS ──
  { name: "Larry Bird", team: "BOS", pos: "SF", years: "1979-1992", ppg: 24.3, rpg: 10.0, apg: 6.3, spg: 1.7, bpg: 0.8, championships: 3, mvps: 3, allNba: 10, allDefense: 3, dpoy: 0, img: "🐦", tag: "Larry Legend", story: "Won 3 consecutive MVPs. Would tell defenders exactly what he'd do, then do it. Walked into the 3-point contest asking 'Who's coming in second?' His trash talk was so legendary opponents would just laugh." },
  { name: "Jerry West", team: "LAL", pos: "SG", years: "1960-1974", ppg: 27.0, rpg: 5.8, apg: 6.7, spg: 0, bpg: 0, championships: 1, mvps: 0, allNba: 12, allDefense: 5, dpoy: 0, img: "🏅", tag: "The Logo", story: "His silhouette IS the NBA logo. The only player to win Finals MVP on the losing team (1969). Averaged 27/6/7 for his career. 'Mr. Clutch' earned his nickname in an era before the term existed. Later became one of the greatest executives ever." },
  { name: "Julius Erving", team: "PHI", pos: "SF", years: "1976-1987", ppg: 22.0, rpg: 6.7, apg: 3.9, spg: 1.8, bpg: 1.5, championships: 1, mvps: 1, allNba: 7, allDefense: 0, dpoy: 0, img: "🦅", tag: "Dr. J", story: "Invented the modern dunk. His ABA years were even more dominant — 28.7 PPG. The baseline reverse layup in the 1980 Finals is the most iconic play before Jordan. Dr. J made basketball cool." },
  { name: "Allen Iverson", team: "PHI", pos: "SG", years: "1996-2010", ppg: 26.7, rpg: 3.7, apg: 6.2, spg: 2.2, bpg: 0.2, championships: 0, mvps: 1, allNba: 7, allDefense: 0, dpoy: 0, img: "⚡", tag: "The Answer", story: "Smallest scoring champion ever at 6'0\". Crossed over Jordan as a rookie. Dragged a mediocre Sixers team to the 2001 Finals and stole Game 1 from the Shaq-Kobe Lakers. 'We talkin about practice.' Cultural icon." },
  { name: "Reggie Miller", team: "IND", pos: "SG", years: "1987-2005", ppg: 18.2, rpg: 3.0, apg: 3.0, spg: 1.1, bpg: 0.2, championships: 0, mvps: 0, allNba: 3, allDefense: 0, dpoy: 0, img: "🥶", tag: "Knick Killer", story: "8 points in 8.9 seconds against the Knicks. His trash talk to Spike Lee courtside is legendary. Held the all-time 3-pointer record until Ray Allen. The original cold-blooded sniper." },
  { name: "Clyde Drexler", team: "POR", pos: "SG", years: "1983-1998", ppg: 20.4, rpg: 6.1, apg: 5.6, spg: 2.0, bpg: 0.7, championships: 1, mvps: 0, allNba: 5, allDefense: 0, dpoy: 0, img: "✈️", tag: "Clyde the Glide", story: "One of the most complete shooting guards ever. Led Blazers to 2 Finals. Averaged 20/6/6 with 2 steals. Overshadowed by Jordan but absolutely his contemporary. Got a ring in Houston with Hakeem in 1995." },
  { name: "Ray Allen", team: "BOS", pos: "SG", years: "1996-2014", ppg: 18.9, rpg: 4.1, apg: 3.4, spg: 1.1, bpg: 0.2, championships: 2, mvps: 0, allNba: 2, allDefense: 0, dpoy: 0, img: "🎬", tag: "Jesus Shuttlesworth", story: "His corner three in Game 6 of the 2013 Finals is the most clutch shot in NBA history — it saved LeBron's legacy. Held the 3-point record before Curry. Also starred in He Got Game." },
  { name: "Dwyane Wade", team: "MIA", pos: "SG", years: "2003-2019", ppg: 22.0, rpg: 4.7, apg: 5.4, spg: 1.5, bpg: 0.8, championships: 3, mvps: 0, allNba: 8, allDefense: 3, dpoy: 0, img: "🌊", tag: "Flash", story: "His 2006 Finals (34.7 PPG) is one of the greatest ever. A shot-blocking guard who could take over any game. Recruited LeBron to Miami, changing NBA power dynamics forever. 3 rings." },
  { name: "James Harden", team: "HOU", pos: "SG", years: "2009-present", ppg: 24.1, rpg: 5.3, apg: 7.0, spg: 1.5, bpg: 0.5, championships: 0, mvps: 1, allNba: 7, allDefense: 0, dpoy: 0, img: "🧔", tag: "The Beard", story: "Averaged 36.1 PPG in 2018-19 — highest since Jordan. His stepback three redefined shot creation. The most prolific free-throw drawer in modern history. Polarizing style, undeniable production." },
  { name: "George Gervin", team: "SAS", pos: "SG", years: "1976-1986", ppg: 25.1, rpg: 4.6, apg: 2.6, spg: 1.2, bpg: 1.0, championships: 0, mvps: 0, allNba: 7, allDefense: 0, dpoy: 0, img: "🧊", tag: "The Iceman", story: "Won 4 scoring titles with the silkiest finger roll in history. Once scored 33 in a quarter. His cool demeanor earned the perfect nickname. Pre-Duncan Spurs legend." },
  { name: "Drazen Petrovic", team: "BKN", pos: "SG", years: "1989-1993", ppg: 15.4, rpg: 2.4, apg: 2.4, spg: 1.0, bpg: 0.1, championships: 0, mvps: 0, allNba: 1, allDefense: 0, dpoy: 0, img: "🎵", tag: "Mozart of Basketball", story: "Revolutionizing the SG position before his tragic death at 28. Averaged 22.3 PPG in his final season. Paved the way for every European star. He was Steph Curry before Steph Curry — a marksman ahead of his time." },
  { name: "Dominique Wilkins", team: "ATL", pos: "SF", years: "1982-1999", ppg: 24.8, rpg: 6.7, apg: 2.5, spg: 1.3, bpg: 0.6, championships: 0, mvps: 0, allNba: 7, allDefense: 0, dpoy: 0, img: "💥", tag: "Human Highlight Film", story: "The most electrifying dunker before Vince Carter. Won the 1985 dunk contest. Legendary battle with Jordan in 1988. 24.8 PPG career average. The Hawks' greatest player ever." },
  { name: "Rick Barry", team: "GSW", pos: "SF", years: "1965-1980", ppg: 23.2, rpg: 6.5, apg: 5.1, spg: 2.0, bpg: 0.5, championships: 1, mvps: 0, allNba: 6, allDefense: 0, dpoy: 0, img: "🤸", tag: "Underhand Free Throws", story: "The only player to lead the NCAA, ABA, and NBA in scoring. His underhand free throw technique gave him a 90% career rate. Won the 1975 Finals MVP. His sons also played in the NBA. One of the most skilled and controversial players of the 70s." },
  { name: "Elgin Baylor", team: "LAL", pos: "SF", years: "1958-1972", ppg: 27.4, rpg: 13.5, apg: 4.3, spg: 0, bpg: 0, championships: 0, mvps: 0, allNba: 10, allDefense: 0, dpoy: 0, img: "🎭", tag: "Ahead of His Time", story: "Averaged 27.4/13.5/4.3 for his CAREER. Scored 71 points in a game in 1960. Pioneered the above-the-rim style of play that MJ later perfected. Tragically retired 9 games before the Lakers won the 1972 championship. One of the most gifted athletes to never win a ring." },
  { name: "Pete Maravich", team: "ATL", pos: "SG", years: "1970-1980", ppg: 24.2, rpg: 4.2, apg: 5.4, spg: 1.4, bpg: 0.1, championships: 0, mvps: 0, allNba: 4, allDefense: 0, dpoy: 0, img: "🎪", tag: "Pistol Pete", story: "Averaged 44.2 PPG in college — WITHOUT a 3-point line or shot clock. His ball-handling was 50 years ahead of its time. YouTube compilations of his passes look fake. Scored 68 points in an NBA game. Died tragically at 40 during a pickup game. The most creative offensive player of his generation." },
  { name: "Kawhi Leonard", team: "LAC", pos: "SF", years: "2011-present", ppg: 20.0, rpg: 6.4, apg: 3.0, spg: 1.7, bpg: 0.5, championships: 2, mvps: 0, allNba: 5, allDefense: 7, dpoy: 2, img: "🤖", tag: "The Klaw", story: "Back-to-back DPOY. Won Finals MVP with two different franchises. His 2019 playoff run — including the buzzer-beater 4-bounce shot vs Philly — was one of the most dominant individual postseasons ever. The quietest superstar." },
  { name: "Paul George", team: "PHI", pos: "SF", years: "2010-present", ppg: 20.8, rpg: 6.3, apg: 3.5, spg: 1.6, bpg: 0.4, championships: 0, mvps: 0, allNba: 6, allDefense: 4, dpoy: 0, img: "🌟", tag: "PG-13", story: "Came back from a gruesome leg injury to become an MVP candidate. Elite two-way wing. Pushed LeBron's Heat to 7 games. 'That's a bad shot' became a meme, but his game is no joke." },
  { name: "Tracy McGrady", team: "ORL", pos: "SG", years: "1997-2013", ppg: 19.6, rpg: 5.6, apg: 4.4, spg: 1.2, bpg: 0.9, championships: 0, mvps: 0, allNba: 7, allDefense: 0, dpoy: 0, img: "🔮", tag: "T-Mac", story: "Scored 13 points in 33 seconds against the Spurs. Won back-to-back scoring titles. His peak was short but blinding. The most talented player to never get past the first round." },
  { name: "Scottie Pippen", team: "CHI", pos: "SF", years: "1987-2004", ppg: 16.1, rpg: 6.4, apg: 5.2, spg: 2.0, bpg: 0.8, championships: 6, mvps: 0, allNba: 7, allDefense: 10, dpoy: 0, img: "🦅", tag: "Batman's Robin", story: "10 All-Defensive selections. In 1993-94 without Jordan, finished 3rd in MVP voting. The most versatile forward of the 90s. Criminally underpaid. Jordan doesn't have 6 rings without Scottie." },
  { name: "Vince Carter", team: "TOR", pos: "SG", years: "1998-2020", ppg: 16.7, rpg: 4.4, apg: 3.2, spg: 1.0, bpg: 0.5, championships: 0, mvps: 0, allNba: 2, allDefense: 0, dpoy: 0, img: "🦇", tag: "Vinsanity", story: "His 2000 Dunk Contest is the greatest ever. The between-the-legs dunk. He dunked OVER a 7'2\" player at the Olympics. Played 22 seasons across 4 decades. Single-handedly made basketball popular in Canada." },
  { name: "Paul Pierce", team: "BOS", pos: "SF", years: "1998-2017", ppg: 19.7, rpg: 5.6, apg: 3.5, spg: 1.3, bpg: 0.6, championships: 1, mvps: 0, allNba: 4, allDefense: 0, dpoy: 0, img: "☘️", tag: "The Truth", story: "Earned his nickname from Shaq after dropping 42 on the Lakers. Won Finals MVP in 2008. Was stabbed 11 times in a nightclub in 2000 and came back to play all 82 games. Tough as nails. The heart and soul of the Celtics for a generation." },
  { name: "Carmelo Anthony", team: "NYK", pos: "SF", years: "2003-2023", ppg: 22.5, rpg: 6.2, apg: 2.7, spg: 1.0, bpg: 0.5, championships: 0, mvps: 0, allNba: 6, allDefense: 0, dpoy: 0, img: "🔥", tag: "Melo", story: "One of the purest scorers in NBA history. His jab step and mid-range game were automatic. Won 3 Olympic gold medals — more than any other men's basketball player. 10 scoring titles. The most complete offensive bag of his generation. Never won a championship but his talent was undeniable." },
  { name: "Spud Webb", team: "ATL", pos: "PG", years: "1985-1998", ppg: 9.9, rpg: 2.1, apg: 5.3, spg: 1.1, bpg: 0.1, championships: 0, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🚀", tag: "5'6\" Dunk Champ", story: "Won the 1986 Slam Dunk Contest at 5'6\", defeating his own teammate Dominique Wilkins. 46-inch vertical — almost 4 feet. Every dunk defied physics." },
  { name: "Sidney Moncrief", team: "MIL", pos: "SG", years: "1979-1991", ppg: 15.6, rpg: 4.7, apg: 3.6, spg: 1.2, bpg: 0.4, championships: 0, mvps: 0, allNba: 5, allDefense: 5, dpoy: 2, img: "🔒", tag: "Original Two-Way Guard", story: "Won the first two DPOY awards ever given (1983, 1984). 5 All-NBA and 5 All-Defensive. He was Kawhi before Kawhi — elite scorer who locked down the best wing every night. Finally Hall of Fame in 2019." },
  { name: "Mahmoud Abdul-Rauf", team: "DEN", pos: "PG", years: "1990-2001", ppg: 14.6, rpg: 1.9, apg: 3.5, spg: 1.0, bpg: 0.1, championships: 0, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🔇", tag: "The Forgotten Scorer", story: "Overcame Tourette syndrome to become Most Improved Player. His national anthem protest in 1996 predated Kaepernick by 20 years and effectively ended his NBA career. One of the smoothest shooters ever, silenced by controversy." },
  { name: "World B. Free", team: "PHI", pos: "SG", years: "1975-1988", ppg: 20.3, rpg: 3.7, apg: 3.7, spg: 1.4, bpg: 0.2, championships: 0, mvps: 0, allNba: 1, allDefense: 0, dpoy: 0, img: "🌍", tag: "Yes, That's His Name", story: "Legally changed his name from Lloyd Free. Averaged 30+ PPG in 1979-80. Had one of the most beautiful rainbow jumpers ever. Peak NBA flamboyance before it was mainstream." },
  { name: "Manu Ginobili", team: "SAS", pos: "SG", years: "2002-2018", ppg: 13.3, rpg: 3.5, apg: 3.8, spg: 1.3, bpg: 0.3, championships: 4, mvps: 0, allNba: 2, allDefense: 0, dpoy: 0, img: "🇦🇷", tag: "Euro Step King", story: "Invented (or popularized) the Euro step. Won Olympic gold for Argentina by beating Team USA. Came off the bench by choice. 4 rings. Could have been a starter and All-Star on any other team." },
  { name: "John Havlicek", team: "BOS", pos: "SF", years: "1962-1978", ppg: 20.8, rpg: 6.3, apg: 4.8, spg: 0, bpg: 0, championships: 8, mvps: 0, allNba: 11, allDefense: 8, dpoy: 0, img: "🏃", tag: "Hondo", story: "'Havlicek stole the ball!' — the most famous radio call in NBA history. Won 8 championships spanning two Celtics dynasties. 11 All-NBA and 8 All-Defensive selections. The ultimate two-way workhorse before the concept existed. Could play guard or forward interchangeably." },
  { name: "Grant Hill", team: "DET", pos: "SF", years: "1994-2013", ppg: 16.7, rpg: 6.0, apg: 4.1, spg: 1.2, bpg: 0.5, championships: 0, mvps: 0, allNba: 5, allDefense: 0, dpoy: 0, img: "🌤️", tag: "The Next Jordan", story: "Was outselling Jordan in shoe sales before ankle injuries destroyed his prime. In his first 6 seasons he averaged 21.6/7.9/6.3 — LeBron-level numbers. The basketball world mourned what could have been. One of the greatest 'what ifs' alongside Sabonis." },
  { name: "Penny Hardaway", team: "ORL", pos: "PG", years: "1993-2008", ppg: 15.2, rpg: 4.5, apg: 5.0, spg: 1.3, bpg: 0.3, championships: 0, mvps: 0, allNba: 3, allDefense: 0, dpoy: 0, img: "💎", tag: "Penny", story: "At 6'7\", he was the prototype for the modern point-forward — a bigger Magic Johnson with more athleticism. He and Shaq made the Magic a Finals team. Then injuries struck. His Lil Penny Nike commercials were iconic. Another devastating 'what if.'" },

  // ── POWER FORWARDS ──
  { name: "Karl Malone", team: "UTA", pos: "PF", years: "1985-2004", ppg: 25.0, rpg: 10.1, apg: 3.6, spg: 1.4, bpg: 0.8, championships: 0, mvps: 2, allNba: 14, allDefense: 4, dpoy: 0, img: "📬", tag: "The Mailman", story: "Second all-time in scoring (36,928 pts) when he retired. 14 All-NBA selections — tied for 2nd most ever. 2 MVPs. The Stockton-Malone pick and roll was the most devastating play of the 90s. Never won a championship — Jordan's Bulls stopped him twice." },
  { name: "Charles Barkley", team: "PHX", pos: "PF", years: "1984-2000", ppg: 22.1, rpg: 11.7, apg: 3.9, spg: 1.5, bpg: 0.8, championships: 0, mvps: 1, allNba: 11, allDefense: 0, dpoy: 0, img: "🏀", tag: "Round Mound of Rebound", story: "At 6'4\" (probably shorter), dominated power forwards a half-foot taller. Won MVP over Jordan in 1993. His TNT commentary career is arguably as legendary as his playing career. No filter. No championships. No regrets." },
  { name: "Kevin Garnett", team: "MIN", pos: "PF", years: "1995-2016", ppg: 17.8, rpg: 10.0, apg: 3.7, spg: 1.3, bpg: 1.4, championships: 1, mvps: 1, allNba: 9, allDefense: 12, dpoy: 1, img: "🐺", tag: "The Big Ticket", story: "12 All-Defensive selections. Won DPOY in 2008. The most intense player ever — his trash talk made opponents question their careers. Carried Minnesota for a decade before winning it all in Boston." },
  { name: "Dirk Nowitzki", team: "DAL", pos: "PF", years: "1998-2019", ppg: 20.7, rpg: 7.5, apg: 2.4, spg: 0.8, bpg: 0.8, championships: 1, mvps: 1, allNba: 12, allDefense: 0, dpoy: 0, img: "🇩🇪", tag: "Wunderboy", story: "His 2011 run — beating the three-headed Heatles — is the greatest individual playoff performance by many measures. The one-legged fadeaway was unguardable. Transformed the PF position. 21 seasons with one franchise." },
  { name: "Giannis Antetokounmpo", team: "MIL", pos: "PF", years: "2013-present", ppg: 23.4, rpg: 9.8, apg: 4.9, spg: 1.1, bpg: 1.3, championships: 1, mvps: 2, allNba: 8, allDefense: 5, dpoy: 1, img: "🦌", tag: "Greek Freak", story: "From selling trinkets on Athens streets to back-to-back MVP. Won DPOY in 2020. His 2021 Finals — 50 points in the closeout Game 6 — was an all-time performance. A 6'11\" point guard-power forward hybrid that shouldn't exist." },
  { name: "Dennis Rodman", team: "CHI", pos: "PF", years: "1986-2000", ppg: 7.3, rpg: 13.1, apg: 1.8, spg: 0.7, bpg: 0.6, championships: 5, mvps: 0, allNba: 2, allDefense: 8, dpoy: 2, img: "🪱", tag: "The Worm", story: "2x DPOY. Greatest rebounder ever pound-for-pound at 6'7\". Led the league in rebounds 7 straight years. Studied the spin of every shooter's ball. Hair colors changed nightly. Dated Madonna. Went to North Korea. Most fascinating personality in NBA history." },
  { name: "Kevin McHale", team: "BOS", pos: "PF", years: "1980-1993", ppg: 17.9, rpg: 7.3, apg: 1.7, spg: 0.3, bpg: 1.7, championships: 3, mvps: 0, allNba: 7, allDefense: 6, dpoy: 0, img: "🏰", tag: "Torture Chamber", story: "Had the greatest low-post move arsenal ever. His 'up and under' was unguardable. 6 All-Defensive teams. Part of the greatest frontcourt ever (Bird, McHale, Parish). His post game is still teaching film today." },
  { name: "Bob Pettit", team: "ATL", pos: "PF", years: "1954-1965", ppg: 26.4, rpg: 16.2, apg: 3.0, spg: 0, bpg: 0, championships: 1, mvps: 2, allNba: 11, allDefense: 0, dpoy: 0, img: "👴", tag: "The OG Power Forward", story: "First player to score 20,000 career points. 2 MVPs. 11 All-NBA selections. Averaged 26.4/16.2 for his CAREER. His 50-point Game 6 in 1958 clinched the Hawks' only title." },
  { name: "Elvin Hayes", team: "WAS", pos: "PF", years: "1968-1984", ppg: 21.0, rpg: 12.5, apg: 1.8, spg: 0, bpg: 0, championships: 1, mvps: 0, allNba: 6, allDefense: 2, dpoy: 0, img: "🔫", tag: "The Big E", story: "Scored 28,313 career points. His turnaround jumper was automatic. Won a championship with the Bullets in 1978. Criminally underappreciated in all-time rankings." },
  { name: "Anthony Davis", team: "LAL", pos: "PF", years: "2012-present", ppg: 24.0, rpg: 10.5, apg: 2.3, spg: 1.3, bpg: 2.3, championships: 1, mvps: 0, allNba: 4, allDefense: 4, dpoy: 0, img: "🦚", tag: "The Brow", story: "One of the most dominant two-way forces when healthy. Won the 2020 title with one of the biggest shots in Finals history. Blocks, steals, rebounds, scoring — elite at everything. Health is the only thing between him and all-time greatness." },
  { name: "Shawn Kemp", team: "SEA", pos: "PF", years: "1989-2003", ppg: 14.6, rpg: 8.4, apg: 1.6, spg: 1.0, bpg: 1.2, championships: 0, mvps: 0, allNba: 3, allDefense: 0, dpoy: 0, img: "⛰️", tag: "Reign Man", story: "The most ferocious dunker of the 90s. The Lister Blister. His connection with Payton defined the Sonics. 3 All-NBA. Went straight from high school. If social media existed, his dunks would break the internet weekly." },
  { name: "Chris Webber", team: "SAC", pos: "PF", years: "1993-2008", ppg: 20.7, rpg: 9.8, apg: 4.2, spg: 1.4, bpg: 1.4, championships: 0, mvps: 0, allNba: 5, allDefense: 0, dpoy: 0, img: "🎰", tag: "C-Webb", story: "The engine of those beloved early-2000s Sacramento Kings — the most fun team that never won a title. Many believe the 2002 WCF against the Lakers was stolen by officiating. Averaged 20/10/4 in his prime. His timeout call in the 1993 NCAA final haunted him but his NBA career was spectacular." },
  { name: "Amare Stoudemire", team: "PHX", pos: "PF", years: "2002-2016", ppg: 18.9, rpg: 7.8, apg: 1.4, spg: 0.8, bpg: 1.3, championships: 0, mvps: 0, allNba: 5, allDefense: 0, dpoy: 0, img: "☀️", tag: "STAT", story: "Nash's partner in crime on the Seven Seconds or Less Suns. His pick-and-roll finishing was devastating. 5 All-NBA selections. Knee injuries robbed him of a longer prime, but when he was healthy, he was one of the most explosive big men ever." },
  { name: "Pau Gasol", team: "LAL", pos: "PF", years: "2001-2019", ppg: 17.0, rpg: 9.2, apg: 3.2, spg: 0.5, bpg: 1.6, championships: 2, mvps: 0, allNba: 4, allDefense: 0, dpoy: 0, img: "🇪🇸", tag: "El Maestro", story: "Kobe's championship partner. His high-post passing and soft touch were the perfect complement to Kobe's aggression. 2 rings with the Lakers. Spain's greatest basketball export. His basketball IQ was off the charts." },
  { name: "Rasheed Wallace", team: "DET", pos: "PF", years: "1995-2013", ppg: 14.4, rpg: 6.7, apg: 1.8, spg: 0.7, bpg: 1.3, championships: 1, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "😤", tag: "Ball Don't Lie", story: "Holds the NBA record for technical fouls in a season (41). His catchphrase 'Ball Don't Lie' after opponents missed free throws became iconic. Was the missing piece on the 2004 champion Pistons. Could shoot threes, post up, and block shots. One of the most talented and temperamental big men ever." },
  { name: "Detlef Schrempf", team: "IND", pos: "SF", years: "1985-2001", ppg: 13.9, rpg: 6.2, apg: 3.4, spg: 0.9, bpg: 0.4, championships: 0, mvps: 0, allNba: 1, allDefense: 0, dpoy: 0, img: "🇩🇪", tag: "German Precision", story: "Two-time Sixth Man of the Year, three-time All-Star. One of the first Europeans to truly thrive. Also appeared on Parks and Recreation. A quiet pioneer." },

  // ── CENTERS ──
  { name: "Bill Russell", team: "BOS", pos: "C", years: "1956-1969", ppg: 15.1, rpg: 22.5, apg: 4.3, spg: 0, bpg: 0, championships: 11, mvps: 5, allNba: 11, allDefense: 1, dpoy: 0, img: "💍", tag: "11 Rings", story: "11 championships in 13 seasons — never to be broken. First Black head coach in NBA history. His rivalry with Wilt defined an era. The DPOY trophy is literally named after him." },
  { name: "Hakeem Olajuwon", team: "HOU", pos: "C", years: "1984-2002", ppg: 21.8, rpg: 11.1, apg: 2.5, spg: 1.7, bpg: 3.1, championships: 2, mvps: 1, allNba: 12, allDefense: 9, dpoy: 2, img: "🌙", tag: "The Dream", story: "Only player to win MVP, DPOY, and Finals MVP in the same season. All-time leader in blocks (3,830). His footwork was so beautiful Kobe flew to Houston to learn. Born in Lagos, didn't play basketball until 15." },
  { name: "Dikembe Mutombo", team: "ATL", pos: "C", years: "1991-2009", ppg: 9.8, rpg: 10.3, apg: 1.0, spg: 0.4, bpg: 2.8, championships: 0, mvps: 0, allNba: 3, allDefense: 6, dpoy: 4, img: "☝️", tag: "Finger Wag", story: "4x DPOY. His finger wag became the most iconic celebration in NBA history. 2nd all-time in blocks. An incredible humanitarian who built hospitals in the Congo." },
  { name: "Ben Wallace", team: "DET", pos: "C", years: "1996-2012", ppg: 5.7, rpg: 9.6, apg: 1.3, spg: 1.3, bpg: 2.0, championships: 1, mvps: 0, allNba: 3, allDefense: 6, dpoy: 4, img: "🛡️", tag: "Undrafted DPOY", story: "Went UNDRAFTED from a D2 school. Won 4 DPOY awards — tied for most ever. Led the 2004 Pistons to upset the Shaq-Kobe Lakers. The afro. The headband. The intensity. Proof that defense wins championships." },
  { name: "Patrick Ewing", team: "NYK", pos: "C", years: "1985-2002", ppg: 21.0, rpg: 9.8, apg: 1.9, spg: 1.0, bpg: 2.4, championships: 0, mvps: 0, allNba: 7, allDefense: 3, dpoy: 0, img: "🗽", tag: "The Franchise", story: "The face of 90s Knicks. Physical, intense, perpetually running into Jordan's Bulls. The 1994 Knicks reached the Finals when Jordan left but lost to Hakeem in 7. Born in the wrong era." },
  { name: "David Robinson", team: "SAS", pos: "C", years: "1989-2003", ppg: 21.1, rpg: 10.6, apg: 2.5, spg: 1.4, bpg: 2.9, championships: 2, mvps: 1, allNba: 10, allDefense: 8, dpoy: 1, img: "⚓", tag: "The Admiral", story: "MVP, DPOY, scoring champ, rebounding champ, blocks leader — all in one career. 71 points in a single game. Naval Academy delayed his debut. 10 All-NBA, 8 All-Defense. Mentored Duncan to start the Spurs dynasty." },
  { name: "Moses Malone", team: "HOU", pos: "C", years: "1974-1995", ppg: 20.3, rpg: 12.2, apg: 1.4, spg: 0.8, bpg: 1.3, championships: 1, mvps: 3, allNba: 8, allDefense: 2, dpoy: 0, img: "🔨", tag: "Fo' Fo' Fo'", story: "3x MVP — only Russell, Kareem, Jordan, LeBron have more. His 'Fo' fo' fo'' prediction for the 1983 playoffs nearly came true (12-1). The greatest offensive rebounder ever. Straight from high school to the ABA/NBA at 19." },
  { name: "Alonzo Mourning", team: "MIA", pos: "C", years: "1992-2008", ppg: 17.1, rpg: 8.5, apg: 1.1, spg: 0.5, bpg: 2.8, championships: 1, mvps: 0, allNba: 2, allDefense: 2, dpoy: 2, img: "🦁", tag: "Zo", story: "2x DPOY. Overcame a kidney transplant and returned to win a championship. His intensity and shot-blocking defined 90s Heat basketball. One of the most inspirational comeback stories in sports." },
  { name: "Nikola Jokic", team: "DEN", pos: "C", years: "2015-present", ppg: 24.9, rpg: 11.8, apg: 7.3, spg: 1.3, bpg: 0.7, championships: 1, mvps: 3, allNba: 7, allDefense: 0, dpoy: 0, img: "🃏", tag: "The Joker", story: "A 6'11\" center who passes like Magic Johnson. Drafted 41st overall. Won 3 MVPs in 4 years. Plays at his own pace — which happens to be slow — and still destroys everyone. The most skilled offensive center ever." },
  { name: "Joel Embiid", team: "PHI", pos: "C", years: "2016-present", ppg: 27.9, rpg: 11.2, apg: 3.6, spg: 0.9, bpg: 1.7, championships: 0, mvps: 1, allNba: 5, allDefense: 3, dpoy: 0, img: "🏔️", tag: "The Process", story: "From Cameroon, didn't touch a basketball until 15. Won scoring title and MVP in 2023. His combination of skill, size, and footwork evokes young Hakeem. The most dominant center of the 2020s." },
  { name: "Willis Reed", team: "NYK", pos: "C", years: "1964-1974", ppg: 18.7, rpg: 12.9, apg: 1.8, spg: 0, bpg: 0, championships: 2, mvps: 1, allNba: 5, allDefense: 1, dpoy: 0, img: "🦁", tag: "The Inspirational Walk", story: "His limping walk onto the court for Game 7 of the 1970 Finals is the most iconic moment in NBA history. Playing on a torn thigh muscle, he hit the first two shots and inspired the Knicks to the championship. Won 2 Finals MVPs. Toughness personified." },
  { name: "Dwight Howard", team: "ORL", pos: "C", years: "2004-2024", ppg: 15.7, rpg: 11.8, apg: 1.4, spg: 0.9, bpg: 1.8, championships: 1, mvps: 0, allNba: 8, allDefense: 5, dpoy: 3, img: "💪", tag: "Superman", story: "3x DPOY. In his Orlando prime he was the most dominant defensive force since Russell. Led the Magic to the 2009 Finals. 8 All-NBA, 5 All-Defensive. Carried the last era of traditional rim-protecting centers." },
  { name: "Rudy Gobert", team: "MIN", pos: "C", years: "2013-present", ppg: 11.7, rpg: 11.6, apg: 1.1, spg: 0.6, bpg: 2.1, championships: 0, mvps: 0, allNba: 2, allDefense: 7, dpoy: 4, img: "🗼", tag: "Stifle Tower", story: "4x DPOY — tied for the most ever. Completely changed how teams approached the paint. The most impactful defensive player of the 2020s." },
  { name: "Marcus Camby", team: "DEN", pos: "C", years: "1996-2013", ppg: 9.5, rpg: 9.8, apg: 1.3, spg: 0.8, bpg: 2.4, championships: 0, mvps: 0, allNba: 0, allDefense: 4, dpoy: 1, img: "🕷️", tag: "Spider", story: "Won DPOY in 2007. Averaged 3.3 BPG in peak Denver seasons. A lanky, long-armed defensive specialist. Deep-cut defensive legend." },
  { name: "Manute Bol", team: "WAS", pos: "C", years: "1985-1995", ppg: 2.6, rpg: 4.2, apg: 0.3, spg: 0.3, bpg: 3.3, championships: 0, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🦒", tag: "7'7\" 3-point shooter", story: "At 7'7\", one of the tallest ever — but could shoot 3s. Once hit 6 threes in a half. His block rate per minute is among the highest ever. Donated nearly all his wealth to Sudanese refugees." },
  { name: "Mark Eaton", team: "UTA", pos: "C", years: "1982-1993", ppg: 6.0, rpg: 7.9, apg: 0.6, spg: 0.3, bpg: 3.5, championships: 0, mvps: 0, allNba: 1, allDefense: 5, dpoy: 2, img: "🧱", tag: "The Human Wall", story: "Was an auto mechanic before being discovered at community college at 21. His 5.56 BPG in 1984-85 is an UNBREAKABLE record. 2x DPOY. An entire career built on one terrifying skill." },
  { name: "Gheorghe Muresan", team: "WAS", pos: "C", years: "1993-2000", ppg: 9.8, rpg: 6.4, apg: 0.5, spg: 0.2, bpg: 1.5, championships: 0, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🗼", tag: "Tallest Ever", story: "At 7'7\", tied with Manute Bol as tallest ever. Won Most Improved Player in 1996. Starred in 'My Giant' with Billy Crystal. A gentle Romanian giant." },
  { name: "Arvydas Sabonis", team: "POR", pos: "C", years: "1995-2003", ppg: 12.0, rpg: 7.3, apg: 2.1, spg: 0.8, bpg: 1.1, championships: 0, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🇱🇹", tag: "Lithuanian Giant", story: "Didn't arrive until age 31 with destroyed knees. Still an All-Star. In his European prime, arguably the most skilled center ever — 7'3\" with Magic-like passing. The greatest 'what if' in basketball." },
  { name: "Yao Ming", team: "HOU", pos: "C", years: "2002-2011", ppg: 19.0, rpg: 9.2, apg: 1.6, spg: 0.4, bpg: 1.9, championships: 0, mvps: 0, allNba: 5, allDefense: 0, dpoy: 0, img: "🇨🇳", tag: "The Great Wall", story: "At 7'6\" with a feathery touch, unstoppable when healthy. Made 8 All-Star games. Opened the door for the NBA in China — a market of 1.4 billion. Injuries robbed his prime but cultural impact is immeasurable." },
  { name: "Robert Parish", team: "BOS", pos: "C", years: "1976-1997", ppg: 14.5, rpg: 9.1, apg: 1.4, spg: 0.7, bpg: 1.5, championships: 4, mvps: 0, allNba: 2, allDefense: 0, dpoy: 0, img: "🎖️", tag: "The Chief", story: "Played 21 NBA seasons — more games (1,611) than anyone at the time. 4 championships. Part of the Bird-McHale-Parish frontcourt. The ultimate durable big man." },
  { name: "Dave Cowens", team: "BOS", pos: "C", years: "1970-1983", ppg: 17.6, rpg: 13.6, apg: 3.8, spg: 1.1, bpg: 0.9, championships: 2, mvps: 1, allNba: 3, allDefense: 3, dpoy: 0, img: "🔧", tag: "The Undersized Warrior", story: "Won MVP in 1973 at 6'9\" — tiny for a center. Compensated with relentless hustle and intensity. Won 2 championships. Would guard point guards in transition. The original small-ball center before the term existed." },
  { name: "Joakim Noah", team: "CHI", pos: "C", years: "2007-2020", ppg: 8.8, rpg: 9.0, apg: 3.0, spg: 0.9, bpg: 1.4, championships: 0, mvps: 0, allNba: 1, allDefense: 2, dpoy: 1, img: "🌀", tag: "Heart & Hustle", story: "Won DPOY in 2014 while averaging 5.4 assists as a center. Energy was unmatched. The weirdest shooting form paired with the biggest heart." },
  { name: "Tyson Chandler", team: "DAL", pos: "C", years: "2001-2020", ppg: 8.2, rpg: 8.9, apg: 0.9, spg: 0.5, bpg: 1.2, championships: 1, mvps: 0, allNba: 1, allDefense: 3, dpoy: 1, img: "🏰", tag: "Rim Guardian", story: "Won DPOY in 2012. His rim protection and lob-finishing with Dirk in Dallas's 2011 run was crucial. The prototypical modern defensive anchor." },

  // ── ROLE PLAYERS & SPECIALISTS ──
  { name: "Robert Horry", team: "SAS", pos: "PF", years: "1992-2008", ppg: 7.0, rpg: 4.8, apg: 2.1, spg: 0.9, bpg: 0.9, championships: 7, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🎯", tag: "Big Shot Rob", story: "7 championship rings — more than Jordan, LeBron, or Kobe. Never averaged more than 12 PPG but hit the biggest shots in history. Proof that clutch is its own superpower." },
  { name: "Hot Rod Williams", team: "CLE", pos: "PF", years: "1986-1999", ppg: 11.6, rpg: 6.2, apg: 1.3, spg: 0.6, bpg: 1.7, championships: 0, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🔥", tag: "Secret Weapon", story: "A versatile big who could block shots and stretch the floor before it was fashionable. Key part of those gritty late-80s Cavs teams that battled Jordan." },
  { name: "Toni Kukoc", team: "CHI", pos: "SF", years: "1993-2006", ppg: 11.6, rpg: 4.2, apg: 3.7, spg: 1.0, bpg: 0.3, championships: 3, mvps: 0, allNba: 0, allDefense: 0, dpoy: 0, img: "🇭🇷", tag: "The Croatian Sensation", story: "Won three European Player of the Year awards BEFORE coming to the NBA. Was the secret weapon of the second Bulls three-peat. Hit the game-winner in Pippen's infamous 'I'm not going in' game. Could play all five positions at 6'11\". Pippen initially resented him; by the end they were brothers." },
  { name: "Dave DeBusschere", team: "NYK", pos: "SF", years: "1962-1974", ppg: 16.1, rpg: 11.0, apg: 2.9, spg: 0, bpg: 0, championships: 2, mvps: 0, allNba: 1, allDefense: 6, dpoy: 0, img: "🎨", tag: "The Complete Forward", story: "Became the youngest player-coach in NBA history at age 24. Won 2 championships with the Knicks. 6 All-Defensive selections. Was also a professional baseball pitcher. The ultimate multi-sport athlete and defensive stopper of his era. The backbone of those legendary early-70s Knicks teams." },
];

const STAT_CATEGORIES = [
  { key: "ppg", label: "Points Per Game", icon: "🏀" },
  { key: "rpg", label: "Rebounds Per Game", icon: "📏" },
  { key: "apg", label: "Assists Per Game", icon: "🎯" },
  { key: "spg", label: "Steals Per Game", icon: "🤏" },
  { key: "bpg", label: "Blocks Per Game", icon: "✋" },
  { key: "championships", label: "Championships", icon: "💍" },
  { key: "mvps", label: "MVP Awards", icon: "🏆" },
  { key: "allNba", label: "All-NBA Selections", icon: "⭐" },
  { key: "allDefense", label: "All-Defensive Teams", icon: "🔒" },
  { key: "dpoy", label: "Defensive POY", icon: "🛡️" },
];

const ERAS = [
  { name: "The Rivalry Era", years: "1979-1988", description: "Magic vs Bird saved the NBA from irrelevance. The league went from tape-delayed Finals to must-see TV. Physical play, smoking in locker rooms, and the birth of basketball as entertainment.", keyPlayers: ["Magic Johnson", "Larry Bird", "Kareem Abdul-Jabbar", "Julius Erving", "Moses Malone", "Isiah Thomas"], keyStats: "Average pace: 100+ possessions. Average 3PA per game: ~2. Physical play with fewer fouls called. Centers dominated.", modernContext: "Today's NBA averages 35+ threes per game. The 80s averaged about 2. But the pace was similar — it was shot selection that was radically different. The 80s Celtics and Lakers would thrive in any era." },
  { name: "The Jordan Era", years: "1988-1998", description: "Michael Jordan turned the NBA into a global phenomenon. The Dream Team. The flu game. Six rings. Physical defense was at its peak — hand-checking, hard fouls, and the 'Jordan Rules' were all legal.", keyPlayers: ["Michael Jordan", "Hakeem Olajuwon", "Patrick Ewing", "John Stockton", "Karl Malone", "Charles Barkley", "Scottie Pippen", "David Robinson"], keyStats: "Scoring was down due to elite defense. Pace slowed. Centers were essential. The 3-pointer was a novelty, not a strategy.", modernContext: "Jordan's defense would be even MORE dominant without hand-check rules. Many analysts believe the 90s were the most talented decade, with 4-5 Hall of Fame centers playing simultaneously." },
  { name: "The Post-Jordan Void", years: "1998-2004", description: "After Jordan's second retirement, the NBA searched for its next icon. Scoring plummeted. The Spurs played 'boring' basketball. The 2004 Pistons won with defense and no stars. AI and Kobe carried the culture.", keyPlayers: ["Allen Iverson", "Kobe Bryant", "Tim Duncan", "Shaquille O'Neal", "Ben Wallace", "Tracy McGrady"], keyStats: "2003-04 had the lowest scoring average (93.4 PPG) in modern history. Zone defense was newly legal. Isolation dominated.", modernContext: "This era's defensive intensity is unmatched. Ben Wallace's Pistons won with vibes, defense, and collective will. Today's spacing would have helped these offenses enormously." },
  { name: "The Analytics Revolution", years: "2004-2014", description: "Steve Nash's Suns proved pace-and-space worked. LeBron and the Heatles changed team-building. Advanced stats began influencing front offices. The mid-range started dying.", keyPlayers: ["LeBron James", "Steve Nash", "Dirk Nowitzki", "Kevin Durant", "Kobe Bryant", "Dwyane Wade", "Kevin Garnett"], keyStats: "Three-point attempts climbed. The corner three emerged as the most efficient shot. PER and Win Shares entered mainstream vocabulary.", modernContext: "Dirk's 2011 run beating the Heatles is the greatest individual playoff performance by many measures. The Heatles proved superteams could work — and changed how stars thought about free agency." },
  { name: "The Three-Point Era", years: "2014-Present", description: "Stephen Curry broke basketball. The Warriors proved small-ball could win titles. Every team now prioritizes shooting. Centers shoot threes. The mid-range is nearly extinct.", keyPlayers: ["Stephen Curry", "Nikola Jokic", "Giannis Antetokounmpo", "Luka Doncic", "Kevin Durant", "Joel Embiid", "Kawhi Leonard"], keyStats: "Teams average 35+ threes per game (up from ~15 in 2000). Scoring at all-time highs. Pace is fastest since the 1980s.", modernContext: "The most skilled era ever in shooting and ball-handling. But critics argue less positional diversity and physical defense. Jokic winning 3 MVPs as a slow, pass-first center shows there's still room for unique styles." },
];

const QUIZ_QUESTIONS = [
  { category: "Stat or Cap", question: "Wilt Chamberlain once averaged 48.5 minutes per game in a season (games are 48 minutes)", answer: true, explanation: "TRUE! In 1961-62, Wilt played every minute including overtimes, averaging 48.5 MPG.", difficulty: "Medium" },
  { category: "Stat or Cap", question: "John Stockton's assist record is so far ahead that the #2 player would need 8+ elite seasons to catch him", answer: true, explanation: "TRUE! Stockton has 15,806 assists. Jason Kidd is 2nd with 12,091. That gap is nearly impossible.", difficulty: "Hard" },
  { category: "Stat or Cap", question: "Dennis Rodman once grabbed 34 rebounds in a single game", answer: true, explanation: "TRUE! 34 boards on March 4, 1992 vs the Pacers. At 6'7\".", difficulty: "Hard" },
  { category: "Stat or Cap", question: "Kobe Bryant scored more career points than Michael Jordan", answer: true, explanation: "TRUE! Kobe 33,643 vs Jordan 32,292. But Jordan's per-game average (30.1) is higher.", difficulty: "Easy" },
  { category: "Stat or Cap", question: "The 1995-96 Bulls went 72-10, the best record until the 2015-16 Warriors went 73-9", answer: true, explanation: "TRUE! Jordan's Bulls held it 20 years until Curry's Warriors broke it — then lost the Finals to LeBron.", difficulty: "Easy" },
  { category: "Stat or Cap", question: "Manute Bol once hit 6 three-pointers in a single half", answer: true, explanation: "TRUE! January 3, 1993, the 7'7\" Manute Bol hit 6 threes in the first half vs the Suns.", difficulty: "Hard" },
  { category: "Stat or Cap", question: "Oscar Robertson averaged a triple-double for an entire season", answer: true, explanation: "TRUE! 1961-62: 30.8/12.5/11.4. Not matched until Westbrook in 2016-17.", difficulty: "Medium" },
  { category: "Stat or Cap", question: "Moses Malone predicted 'Fo' fo' fo'' and the Sixers went 12-1 in the 1983 playoffs", answer: true, explanation: "TRUE! They lost just one game. Close enough to his legendary prediction.", difficulty: "Medium" },
  { category: "Stat or Cap", question: "Gary Payton is the only point guard to win Defensive Player of the Year", answer: true, explanation: "TRUE! Payton won DPOY in 1996. No other PG has ever won it.", difficulty: "Medium" },
  { category: "Stat or Cap", question: "Tim Duncan made 15 All-NBA AND 15 All-Defensive teams", answer: true, explanation: "TRUE! The only player to achieve both. 15 and 15. Absurd two-way longevity.", difficulty: "Hard" },
  { category: "Stat or Cap", question: "Pete Maravich averaged 44.2 PPG in college — without a 3-point line", answer: true, explanation: "TRUE! Pistol Pete's college numbers are mind-boggling. He also didn't have a shot clock for most of his college career.", difficulty: "Medium" },
  { category: "Stat or Cap", question: "Tim Duncan never received a technical foul in his career", answer: false, explanation: "CAP! Duncan got ejected once for laughing on the bench in 2007. He was mild-mannered but not perfect.", difficulty: "Medium" },
  { category: "Stat or Cap", question: "Michael Jordan was drafted #1 overall in the 1984 Draft", answer: false, explanation: "CAP! Jordan was #3. Rockets took Hakeem #1 (great), Blazers took Sam Bowie #2 (worst pick ever).", difficulty: "Easy" },
  { category: "Stat or Cap", question: "Rudy Gobert has won more DPOY awards than any other player in history", answer: false, explanation: "CAP! Gobert is tied with Ben Wallace and Dikembe Mutombo at 4 each.", difficulty: "Hard" },
  { category: "Stat or Cap", question: "Rasheed Wallace once received 50 technical fouls in a single season", answer: false, explanation: "CAP! Close though — Sheed holds the record with 41 technicals in 2000-01. 50 would have gotten him suspended for the season.", difficulty: "Hard" },

  { category: "Who Am I", question: "I'm 5'3\", the shortest ever, and I blocked Patrick Ewing's shot.", answer: "Muggsy Bogues", options: ["Muggsy Bogues", "Spud Webb", "Earl Boykins", "Nate Robinson"], difficulty: "Easy" },
  { category: "Who Am I", question: "I went undrafted from a D2 school, won 4 DPOY awards, and upset the Shaq-Kobe Lakers.", answer: "Ben Wallace", options: ["Ben Wallace", "Dennis Rodman", "Dikembe Mutombo", "Marcus Camby"], difficulty: "Medium" },
  { category: "Who Am I", question: "I have 7 rings but never averaged more than 12 PPG.", answer: "Robert Horry", options: ["Robert Horry", "Derek Fisher", "Steve Kerr", "John Salley"], difficulty: "Medium" },
  { category: "Who Am I", question: "I'm 7'7\", a shot-blocker who once hit 6 threes in a half.", answer: "Manute Bol", options: ["Manute Bol", "Gheorghe Muresan", "Yao Ming", "Mark Eaton"], difficulty: "Hard" },
  { category: "Who Am I", question: "I legally changed my name to 'World' and averaged 30+ PPG.", answer: "World B. Free", options: ["World B. Free", "Metta World Peace", "Nate Archibald", "George Gervin"], difficulty: "Hard" },
  { category: "Who Am I", question: "I won back-to-back MVPs with 'Seven Seconds or Less' but never got a ring.", answer: "Steve Nash", options: ["Steve Nash", "Chris Paul", "Jason Kidd", "Gary Payton"], difficulty: "Easy" },
  { category: "Who Am I", question: "I overcame Tourette syndrome, won MIP, and my anthem protest predated Kaepernick by 20 years.", answer: "Mahmoud Abdul-Rauf", options: ["Mahmoud Abdul-Rauf", "Craig Hodges", "Latrell Sprewell", "Kareem Abdul-Jabbar"], difficulty: "Hard" },
  { category: "Who Am I", question: "I was an auto mechanic, discovered at community college, and set the BPG record at 5.56.", answer: "Mark Eaton", options: ["Mark Eaton", "Manute Bol", "Dikembe Mutombo", "Alonzo Mourning"], difficulty: "Hard" },
  { category: "Who Am I", question: "I crossed over MJ as a rookie and am the smallest scoring champion ever.", answer: "Allen Iverson", options: ["Allen Iverson", "Isiah Thomas", "Tim Hardaway", "Stephon Marbury"], difficulty: "Easy" },
  { category: "Who Am I", question: "I won 3 MVPs and predicted 'Fo' fo' fo'.' I'm the greatest offensive rebounder ever.", answer: "Moses Malone", options: ["Moses Malone", "Wilt Chamberlain", "Kareem Abdul-Jabbar", "Bill Russell"], difficulty: "Medium" },
  { category: "Who Am I", question: "I led the Bad Boy Pistons to back-to-back titles and was left off the Dream Team.", answer: "Isiah Thomas", options: ["Isiah Thomas", "Joe Dumars", "Bill Laimbeer", "Dennis Rodman"], difficulty: "Easy" },
  { category: "Who Am I", question: "I won the first two DPOY awards ever given. I was Kawhi before Kawhi.", answer: "Sidney Moncrief", options: ["Sidney Moncrief", "Michael Cooper", "Gary Payton", "Alvin Robertson"], difficulty: "Hard" },
  { category: "Who Am I", question: "I won 3 DPOYs, 8 All-NBA, led the Magic to the 2009 Finals. They call me Superman.", answer: "Dwight Howard", options: ["Dwight Howard", "Shaquille O'Neal", "David Robinson", "Alonzo Mourning"], difficulty: "Medium" },
  { category: "Who Am I", question: "My silhouette IS the NBA logo. I'm the only Finals MVP from a losing team.", answer: "Jerry West", options: ["Jerry West", "Elgin Baylor", "Oscar Robertson", "Bob Cousy"], difficulty: "Medium" },
  { category: "Who Am I", question: "I averaged 44.2 PPG in college without a 3-point line. They called me Pistol.", answer: "Pete Maravich", options: ["Pete Maravich", "Jerry West", "Rick Barry", "George Gervin"], difficulty: "Easy" },
  { category: "Who Am I", question: "I limped onto the court for Game 7 of the 1970 Finals and inspired the Knicks to a championship.", answer: "Willis Reed", options: ["Willis Reed", "Patrick Ewing", "Walt Frazier", "Dave DeBusschere"], difficulty: "Medium" },

  { category: "Era Clash", question: "Who had more career blocks: Hakeem Olajuwon or Dikembe Mutombo?", answer: "Hakeem Olajuwon", options: ["Hakeem Olajuwon", "Dikembe Mutombo"], explanation: "Hakeem: 3,830 (all-time record). Mutombo: 3,289.", difficulty: "Medium" },
  { category: "Era Clash", question: "Who had more All-Defensive selections: Tim Duncan (15) or Kobe Bryant (12)?", answer: "Tim Duncan", options: ["Tim Duncan", "Kobe Bryant"], explanation: "Duncan's 15 are the most ever. Kobe's 12 are most for a guard.", difficulty: "Medium" },
  { category: "Era Clash", question: "Who won more DPOY awards: Rudy Gobert (4) or Dwight Howard (3)?", answer: "Rudy Gobert", options: ["Rudy Gobert", "Dwight Howard"], explanation: "Gobert has 4, Howard has 3. Gobert is tied for the all-time record.", difficulty: "Hard" },
  { category: "Era Clash", question: "Who has more All-NBA selections: LeBron James (20) or Kareem Abdul-Jabbar (15)?", answer: "LeBron James", options: ["LeBron James", "Kareem Abdul-Jabbar"], explanation: "LeBron's 20 is the all-time record. Kareem and Duncan are at 15.", difficulty: "Medium" },
  { category: "Era Clash", question: "Who had the higher career scoring average: Wilt Chamberlain or Michael Jordan?", answer: "Tied at 30.1", options: ["Wilt Chamberlain", "Michael Jordan", "Tied at 30.1"], explanation: "They're tied at 30.1 PPG — highest in NBA history. Two eras, identical averages.", difficulty: "Hard" },
];

// ═══ MAIN COMPONENT ═══
export default function HoopsIQ() {
  const [tab, setTab] = useState("home");
  const [team, setTeam] = useState(null);
  const [quiz, setQuiz] = useState({ on: false, qi: 0, score: 0, answered: false, sel: null, streak: 0, best: 0, total: 0 });
  const [cat, setCat] = useState("ppg");
  const [era, setEra] = useState(0);
  const [search, setSearch] = useState("");
  const [picker, setPicker] = useState(false);
  const [exp, setExp] = useState(null);
  const [qCat, setQCat] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const searched = search
    ? PLAYERS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.tag.toLowerCase().includes(search.toLowerCase()) || p.team.toLowerCase().includes(search.toLowerCase()) || p.pos.toLowerCase().includes(search.toLowerCase()) || (TEAMS[p.team]?.name||"").toLowerCase().includes(search.toLowerCase()))
    : team ? PLAYERS.filter(p => p.team === team) : PLAYERS;

  const ranked = [...searched].filter(p => ["ppg","rpg","apg","spg","bpg"].includes(cat) ? true : p[cat] > 0).sort((a,b) => b[cat] - a[cat]);
  const display = showAll ? ranked : ranked.slice(0, 25);

  const getQs = () => qCat === "all" ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter(q => q.category === qCat);
  const startQ = c => { setQCat(c); setQuiz({ on: true, qi: 0, score: 0, answered: false, sel: null, streak: 0, best: 0, total: 0 }); };
  const answerQ = a => {
    const q = getQs()[quiz.qi % getQs().length];
    const ok = a === q.answer;
    const ns = ok ? quiz.streak + 1 : 0;
    setQuiz(p => ({ ...p, answered: true, sel: a, score: ok ? p.score + (q.difficulty==="Hard"?30:q.difficulty==="Medium"?20:10)*(1+p.streak*.1) : p.score, streak: ns, best: Math.max(p.best, ns), total: p.total + 1 }));
  };
  const nextQ = () => setQuiz(p => ({ ...p, qi: p.qi + 1, answered: false, sel: null }));
  const cq = getQs()[quiz.qi % getQs().length];

  const C = ({ children, style, ...props }) => <div style={{ background: "rgba(12,20,69,.85)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 14, padding: 20, transition: "all .2s", backdropFilter: "blur(10px)", ...style }} {...props}>{children}</div>;

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", background: "#0C1445", color: "#F8F6F0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;500;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:rgba(0,178,169,.3);border-radius:3px}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        .bb{font-family:'Bebas Neue',sans-serif;letter-spacing:1.5px}
        .mn{font-family:'Space Mono',monospace}
        .nt{font-family:'Space Mono',monospace;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;padding:8px 14px;border-radius:8px;border:none;cursor:pointer;white-space:nowrap;transition:all .2s;background:transparent;color:rgba(248,246,240,.45)}
        .nt:hover{color:#F8F6F0;background:rgba(0,178,169,.08)}.nt.on{background:linear-gradient(135deg,#00B2A9,#007A75);color:#F8F6F0;box-shadow:0 0 20px rgba(0,178,169,.25)}
        .bt{font-family:'Space Mono',monospace;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;padding:12px 24px;border-radius:10px;border:none;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:8px}
        .bt:hover{transform:translateY(-1px)}
        .bp{background:linear-gradient(135deg,#00B2A9,#007A75);color:#F8F6F0;box-shadow:0 4px 20px rgba(0,178,169,.3)}
        .bs{background:rgba(255,255,255,.05);color:#F8F6F0;border:1px solid rgba(255,255,255,.12)}
        .bg{background:transparent;color:#00B2A9;border:1px solid rgba(0,178,169,.4);padding:8px 16px;font-size:11px}
        .bg.on{background:rgba(0,178,169,.2)}
        .pl{font-family:'Space Mono',monospace;font-size:11px;padding:6px 12px;border-radius:20px;border:1px solid rgba(255,255,255,.1);background:transparent;color:rgba(248,246,240,.5);cursor:pointer;transition:all .2s;white-space:nowrap}
        .pl:hover,.pl.on{border-color:#00B2A9;color:#00B2A9;background:rgba(0,178,169,.12)}
        .qo{padding:14px 18px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:#F8F6F0;font-size:14px;cursor:pointer;transition:all .2s;text-align:left;font-family:'DM Sans',sans-serif;width:100%}
        .qo:hover:not(:disabled){border-color:#00B2A9;background:rgba(0,178,169,.08)}
        .qo.ok{border-color:#4CAF50;background:rgba(76,175,80,.15)}.qo.no{border-color:#f44336;background:rgba(244,67,54,.15)}
      `}</style>

      <div style={{ position: "fixed", inset: 0, background: "radial-gradient(ellipse at 20% 0%,rgba(0,178,169,.12) 0%,transparent 50%),radial-gradient(ellipse at 80% 100%,rgba(92,45,145,.12) 0%,transparent 50%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", inset: 0, opacity: .025, backgroundImage: "linear-gradient(90deg,#00B2A9 1px,transparent 1px),linear-gradient(#00B2A9 1px,transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <nav style={{ position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(20px)", background: "rgba(12,20,69,.92)", borderBottom: "1px solid rgba(0,178,169,.15)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px", flexWrap: "wrap", gap: 10 }}>
            <div onClick={() => setTab("home")} style={{ cursor: "pointer" }}>
              <div className="bb" style={{ fontSize: 26, background: "linear-gradient(135deg,#00B2A9,#FF6B35)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>HOOPS IQ</div>
              <div className="mn" style={{ fontSize: 9, letterSpacing: 3, background: "linear-gradient(135deg,#FFC72C,#FF6B35)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>BASKETBALL ENCYCLOPEDIA</div>
            </div>
            <div style={{ display: "flex", gap: 4, overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
              {[["home","🏠 Home"],["game","🎮 Play"],["rankings","📊 Stats"],["history","📚 History"]].map(([id,l]) => (
                <button key={id} className={`nt ${tab===id?"on":""}`} onClick={() => { setTab(id); if(id==="game") setQuiz(p=>({...p,on:false})); }}>{l}</button>
              ))}
            </div>
          </div>
        </nav>

        <main style={{ maxWidth: 1200, margin: "0 auto", padding: "30px 20px", animation: "fadeIn .35s" }} key={tab}>

          {/* ═══ HOME ═══ */}
          {tab === "home" && <>
            <div style={{ textAlign: "center", padding: "50px 20px 30px" }}>
              <div className="mn" style={{ display: "inline-block", fontSize: 11, textTransform: "uppercase", letterSpacing: 3, padding: "5px 14px", border: "1px solid #00B2A9", borderRadius: 20, color: "#00B2A9", marginBottom: 20 }}>🏀 100 Players • {QUIZ_QUESTIONS.length} Questions • 5 Eras</div>
              <h1 className="bb" style={{ fontSize: "clamp(52px,10vw,90px)", lineHeight: .9 }}>
                <span style={{ color: "#00B2A9" }}>HOOPS</span>{" "}<span style={{ color: "#FF6B35" }}>IQ</span>
              </h1>
              <p style={{ fontSize: 15, color: "rgba(248,246,240,.55)", maxWidth: 560, margin: "16px auto 28px", lineHeight: 1.6 }}>The ultimate gamified NBA encyclopedia. Test your knowledge, explore every era, and discover obscure legends across 10 statistical categories.</p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                <button className="bt bp" onClick={() => setTab("game")}>🎮 Play The Game</button>
                <button className="bt bs" onClick={() => setTab("rankings")}>📊 100 Player Rankings</button>
                <button className="bt bs" onClick={() => setTab("history")}>📚 NBA Time Machine</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(100px,1fr))", gap: 10, margin: "20px 0" }}>
              {[[100,"Players"],[QUIZ_QUESTIONS.length,"Questions"],[5,"Eras"],[Object.keys(TEAMS).length,"Teams"],[10,"Stat Cats"],[PLAYERS.filter(p=>p.dpoy>0).length,"DPOY Winners"],[PLAYERS.filter(p=>p.allDefense>0).length,"All-Defense"]].map(([n,l],i) => (
                <C key={i} style={{ textAlign: "center", padding: "14px 8px" }}>
                  <div className="bb" style={{ fontSize: 30, color: "#FFC72C" }}>{n}</div>
                  <div style={{ fontSize: 9, color: "rgba(248,246,240,.4)", textTransform: "uppercase", letterSpacing: 1 }}>{l}</div>
                </C>
              ))}
            </div>
            <h2 className="bb" style={{ fontSize: 28, color: "#FF6B35", marginTop: 30 }}>🔥 Featured Stories</h2>
            <p style={{ color: "rgba(248,246,240,.45)", fontSize: 13, marginBottom: 16 }}>The wildest tales from basketball history — click any to explore</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 14 }}>
              {PLAYERS.filter(p => ["Wilt Chamberlain","Ben Wallace","Muggsy Bogues","Isiah Thomas","Moses Malone","Pete Maravich","Willis Reed","Dennis Rodman"].includes(p.name)).map(p => (
                <C key={p.name} style={{ cursor: "pointer" }} onClick={() => { setTab("rankings"); setSearch(p.name); }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 32 }}>{p.img}</span>
                    <span className="mn" style={{ fontSize: 10, padding: "3px 8px", borderRadius: 12, background: `${TEAMS[p.team]?.color}20`, color: TEAMS[p.team]?.color, height: "fit-content" }}>{p.team}</span>
                  </div>
                  <div className="bb" style={{ fontSize: 20, marginTop: 8 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: "rgba(248,246,240,.4)", marginBottom: 6 }}>{p.pos} • {p.years}</div>
                  <div className="mn" style={{ display: "inline-block", fontSize: 9, textTransform: "uppercase", letterSpacing: 1, padding: "3px 8px", borderRadius: 6, background: "rgba(0,178,169,.12)", color: "#00B2A9", marginBottom: 10 }}>{p.tag}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(248,246,240,.6)" }}>{p.story.substring(0, 200)}...</div>
                </C>
              ))}
            </div>
          </>}

          {/* ═══ GAME ═══ */}
          {tab === "game" && <>
            {!quiz.on ? <>
              <h2 className="bb" style={{ fontSize: 32 }}><span style={{ color: "#00B2A9" }}>🎮</span> Choose Your Game Mode</h2>
              <p style={{ color: "rgba(248,246,240,.45)", fontSize: 13, marginBottom: 20 }}>{QUIZ_QUESTIONS.length} questions across 3 categories. Build your streak!</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 14 }}>
                {[["Stat or Cap","📊","Outrageous NBA stat — real or fake?"],["Who Am I","🎭","We describe a player. Can you name them?"],["Era Clash","⚔️","Compare players and teams across eras."],["all","🌀","All categories mixed. The ultimate test."]].map(([c,ico,d]) => (
                  <C key={c} style={{ cursor: "pointer", textAlign: "center", padding: 28 }} onClick={() => startQ(c)}>
                    <div style={{ fontSize: 44, marginBottom: 12 }}>{ico}</div>
                    <div className="bb" style={{ fontSize: 22 }}>{c==="all"?"Mixed Bag":c}</div>
                    <div style={{ fontSize: 12, color: "rgba(248,246,240,.45)", lineHeight: 1.5, marginTop: 6 }}>{d}</div>
                    <div className="mn" style={{ fontSize: 10, color: "#00B2A9", marginTop: 8 }}>{c==="all"?QUIZ_QUESTIONS.length:QUIZ_QUESTIONS.filter(q=>q.category===c).length} questions</div>
                  </C>
                ))}
              </div>
            </> : <>
              <div style={{ maxWidth: 700, margin: "0 auto", animation: "slideUp .3s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
                  <div><div className="bb" style={{ fontSize: 44, color: "#FFC72C" }}>{Math.round(quiz.score)}</div><div style={{ fontSize: 11, color: "rgba(248,246,240,.35)" }}>POINTS</div></div>
                  <div style={{ textAlign: "right" }}>
                    {quiz.streak > 0 && <div className="mn" style={{ fontSize: 12, color: "#FF6B35" }}>🔥 {quiz.streak} streak</div>}
                    <div style={{ fontSize: 11, color: "rgba(248,246,240,.35)" }}>Q{quiz.total+(quiz.answered?0:1)} • Best: {quiz.best}🔥</div>
                    <button className="bt bg" style={{ marginTop: 6, fontSize: 10, padding: "6px 12px" }} onClick={() => setQuiz(p=>({...p,on:false}))}>← Back</button>
                  </div>
                </div>
                <C style={{ padding: 28 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                    <span className="mn" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, padding: "3px 10px", borderRadius: 6, background: cq.category==="Stat or Cap"?"rgba(0,178,169,.12)":cq.category==="Who Am I"?"rgba(255,107,53,.12)":"rgba(92,45,145,.12)", color: cq.category==="Stat or Cap"?"#00B2A9":cq.category==="Who Am I"?"#FF6B35":"#753BBD" }}>{cq.category}</span>
                    <span className="mn" style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, background: cq.difficulty==="Easy"?"rgba(76,175,80,.15)":cq.difficulty==="Medium"?"rgba(255,199,44,.15)":"rgba(244,67,54,.15)", color: cq.difficulty==="Easy"?"#81C784":cq.difficulty==="Medium"?"#FFD54F":"#E57373" }}>{cq.difficulty}</span>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 500, lineHeight: 1.5, marginBottom: 20 }}>{cq.question}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {cq.category==="Stat or Cap" ? <>
                      <button className={`qo ${quiz.answered?(cq.answer===true?"ok":"no"):""}`} onClick={() => !quiz.answered&&answerQ(true)} disabled={quiz.answered}>📊 STAT — That's Real</button>
                      <button className={`qo ${quiz.answered?(cq.answer===false?"ok":"no"):""}`} onClick={() => !quiz.answered&&answerQ(false)} disabled={quiz.answered}>🧢 CAP — No Way</button>
                    </> : cq.options?.map(o => (
                      <button key={o} className={`qo ${quiz.answered?(o===cq.answer?"ok":quiz.sel===o?"no":""):""}`} onClick={() => !quiz.answered&&answerQ(o)} disabled={quiz.answered}>{o}</button>
                    ))}
                  </div>
                  {quiz.answered && (
                    <div style={{ marginTop: 18, padding: 18, borderRadius: 10, background: "rgba(255,199,44,.06)", border: "1px solid rgba(255,199,44,.15)", fontSize: 13, lineHeight: 1.6 }}>
                      <strong style={{ color: quiz.sel===cq.answer?"#81C784":"#E57373" }}>{quiz.sel===cq.answer?"🎯 Correct!":"❌ Not quite!"}{quiz.streak>2&&quiz.sel===cq.answer&&` 🔥 ${quiz.streak} in a row!`}</strong>
                      <p style={{ marginTop: 6, color: "rgba(248,246,240,.7)" }}>{cq.explanation}</p>
                      <button className="bt bp" onClick={nextQ} style={{ marginTop: 14, fontSize: 11, padding: "10px 20px" }}>Next Question →</button>
                    </div>
                  )}
                </C>
              </div>
            </>}
          </>}

          {/* ═══ RANKINGS ═══ */}
          {tab === "rankings" && <>
            <h2 className="bb" style={{ fontSize: 32 }}><span style={{ color: "#FFC72C" }}>📊</span> Statistical Rankings</h2>
            <p style={{ color: "rgba(248,246,240,.45)", fontSize: 13, marginBottom: 16 }}>100 players across 10 categories — sort, filter, discover</p>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 16, padding: 14, background: "rgba(255,255,255,.025)", borderRadius: 10, border: "1px solid rgba(255,255,255,.05)" }}>
              <input value={search} onChange={e => { setSearch(e.target.value); setShowAll(false); }} placeholder="Search players, teams, positions..." style={{ flex: 1, minWidth: 180, padding: "10px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,.1)", background: "rgba(255,255,255,.04)", color: "#F8F6F0", fontFamily: "'DM Sans'", fontSize: 13, outline: "none" }} />
              <button className="bt bg" onClick={() => setPicker(true)}>
                {team ? <><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: TEAMS[team]?.color, marginRight: 4 }} />{team}</> : "🏀 All Teams"}
              </button>
              {team && <button className="bt bg" style={{ color: "#FF6B35", borderColor: "#FF6B35" }} onClick={() => setTeam(null)}>✕</button>}
              {search && <button className="bt bg" style={{ color: "#FF6B35", borderColor: "#FF6B35" }} onClick={() => setSearch("")}>Clear</button>}
            </div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 18, overflowX: "auto" }}>
              {STAT_CATEGORIES.map(c => (
                <button key={c.key} className={`pl ${cat===c.key?"on":""}`} onClick={() => { setCat(c.key); setShowAll(false); }}>{c.icon} {c.label}</button>
              ))}
            </div>
            <div className="mn" style={{ fontSize: 11, color: "rgba(248,246,240,.4)", marginBottom: 12 }}>
              Showing {display.length} of {ranked.length} • Sorted by {STAT_CATEGORIES.find(c=>c.key===cat)?.label}
              {cat === "dpoy" || cat === "allDefense" || cat === "allNba" || cat === "mvps" || cat === "championships" ? " (players with 0 hidden)" : ""}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 12 }}>
              {display.map((p, i) => (
                <C key={p.name} style={{ cursor: "pointer", borderColor: i<3?["#FFC72C","#00B2A9","#FF6B35"][i]:undefined, borderWidth: i<3?1.5:1 }} onClick={() => setExp(exp===p.name?null:p.name)}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 28 }}>{p.img}</span>
                    <span className="bb" style={{ fontSize: 24, color: "rgba(248,246,240,.1)" }}>#{i+1}</span>
                  </div>
                  <div className="bb" style={{ fontSize: 19, marginTop: 5 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "rgba(248,246,240,.38)", marginBottom: 5 }}>{TEAMS[p.team]?.name||p.team} • {p.pos} • {p.years}</div>
                  <div className="mn" style={{ display: "inline-block", fontSize: 9, textTransform: "uppercase", letterSpacing: 1, padding: "2px 7px", borderRadius: 5, background: "rgba(0,178,169,.1)", color: "#00B2A9", marginBottom: 8 }}>{p.tag}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span className="bb" style={{ fontSize: 28, color: "#FFC72C" }}>{p[cat]}</span>
                    <span style={{ fontSize: 10, color: "rgba(248,246,240,.35)", textTransform: "uppercase" }}>{STAT_CATEGORIES.find(c=>c.key===cat)?.label}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 5, marginTop: 8 }}>
                    {[["ppg","PPG"],["rpg","RPG"],["apg","APG"],["spg","SPG"],["bpg","BPG"]].map(([k,l]) => (
                      <div key={k} style={{ textAlign: "center", padding: "5px 2px", background: "rgba(255,255,255,.025)", borderRadius: 5 }}>
                        <div className="mn" style={{ fontSize: 11, fontWeight: 700 }}>{p[k]}</div>
                        <div style={{ fontSize: 7, color: "rgba(248,246,240,.3)", textTransform: "uppercase" }}>{l}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 5, marginTop: 5 }}>
                    {[["championships","💍","RINGS"],["mvps","🏆","MVP"],["allNba","⭐","All-NBA"],["allDefense","🔒","All-Def"],["dpoy","🛡️","DPOY"]].map(([k,ico,l]) => (
                      <div key={k} style={{ textAlign: "center", padding: "5px 2px", background: p[k]>0?"rgba(255,199,44,.05)":"rgba(255,255,255,.015)", borderRadius: 5, opacity: p[k]>0?1:.35 }}>
                        <div style={{ fontSize: 11 }}>{ico}<span className="mn" style={{ fontSize: 10, fontWeight: 700, marginLeft: 2 }}>{p[k]}</span></div>
                        <div style={{ fontSize: 6, color: "rgba(248,246,240,.3)", textTransform: "uppercase", letterSpacing: .5 }}>{l}</div>
                      </div>
                    ))}
                  </div>
                  {exp===p.name && <div style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(248,246,240,.65)", marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,.06)", animation: "slideUp .2s" }}>{p.story}</div>}
                </C>
              ))}
            </div>
            {!showAll && ranked.length > 25 && <div style={{ textAlign: "center", marginTop: 20 }}><button className="bt bp" onClick={() => setShowAll(true)}>Show All {ranked.length} Players</button></div>}
            {showAll && ranked.length > 25 && <div style={{ textAlign: "center", marginTop: 20 }}><button className="bt bg" onClick={() => setShowAll(false)}>Show Top 25</button></div>}
            {ranked.length === 0 && <C style={{ textAlign: "center", padding: 40 }}><div style={{ fontSize: 40, marginBottom: 10 }}>🔍</div><div>No players found</div><div style={{ color: "rgba(248,246,240,.4)", fontSize: 13, marginTop: 4 }}>Try a different search or clear filters</div></C>}
          </>}

          {/* ═══ HISTORY ═══ */}
          {tab === "history" && <>
            <h2 className="bb" style={{ fontSize: 32 }}><span style={{ color: "#753BBD" }}>📚</span> NBA Time Machine</h2>
            <p style={{ color: "rgba(248,246,240,.45)", fontSize: 13, marginBottom: 16 }}>Travel through basketball history with modern context</p>
            <div style={{ display: "flex", gap: 4, overflowX: "auto", marginBottom: 20, WebkitOverflowScrolling: "touch" }}>
              {ERAS.map((e,i) => <button key={i} className={`pl ${era===i?"on":""}`} onClick={() => setEra(i)}>{e.name}</button>)}
            </div>
            {(() => { const e = ERAS[era]; return (
              <C style={{ padding: 28, animation: "slideUp .3s" }}>
                <div className="mn" style={{ fontSize: 12, color: "#00B2A9" }}>{e.years}</div>
                <div className="bb" style={{ fontSize: 32, marginBottom: 4 }}>{e.name}</div>
                <div style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(248,246,240,.65)", marginBottom: 20 }}>{e.description}</div>
                <div className="mn" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, color: "#FF6B35", marginBottom: 10 }}>Key Players</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {e.keyPlayers.map(name => { const pl = PLAYERS.find(p=>p.name===name); return (
                    <span key={name} style={{ padding: "5px 12px", borderRadius: 20, fontSize: 12, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", cursor: "pointer", transition: "all .2s" }}
                      onClick={() => { setTab("rankings"); setSearch(name); }}>{pl?.img} {name}</span>
                  );})}
                </div>
                <div className="mn" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, color: "#FF6B35", marginBottom: 8 }}>Stats & Style</div>
                <div style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(248,246,240,.55)", marginBottom: 16 }}>{e.keyStats}</div>
                <div style={{ padding: 18, background: "rgba(92,45,145,.08)", border: "1px solid rgba(92,45,145,.15)", borderRadius: 10 }}>
                  <div className="mn" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, color: "#753BBD", marginBottom: 6 }}>🔬 Modern Context</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(248,246,240,.65)" }}>{e.modernContext}</div>
                </div>
              </C>
            );})()}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 12, marginTop: 20 }}>
              {[["#00B2A9","Did You Know?","Wilt Chamberlain played 3,882 of 3,890 possible minutes in 1961-62. He sat for 8 minutes ALL SEASON."],["#FF6B35","Era Evolution","Teams attempted ~2 threes per game in 1980. By 2024, that exceeded 35. The entire geometry of basketball changed."],["#FFC72C","Cross-Era Debate","Bill Russell won 11 titles with 8 teams in the league. Today there are 30. Context changes everything in GOAT debates."],["#753BBD","Rule Changes","Hand-checking was banned in 2004. This single change transformed the NBA — guard scoring exploded and physicality decreased dramatically."]].map(([c,t,d],i) => (
                <C key={i} style={{ borderLeft: `3px solid ${c}` }}>
                  <div className="mn" style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: 2, color: c, marginBottom: 6 }}>{t}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.55, color: "rgba(248,246,240,.6)" }}>{d}</div>
                </C>
              ))}
            </div>
          </>}
        </main>
      </div>

      {/* ═══ TEAM PICKER ═══ */}
      {picker && (
        <div onClick={() => setPicker(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", backdropFilter: "blur(8px)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, animation: "fadeIn .15s" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#162055", border: "1px solid rgba(0,178,169,.2)", borderRadius: 18, maxWidth: 580, width: "100%", maxHeight: "80vh", overflowY: "auto", padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span className="bb" style={{ fontSize: 24 }}>Pick Your Team</span>
              <button onClick={() => setPicker(false)} style={{ background: "none", border: "none", color: "#F8F6F0", fontSize: 22, cursor: "pointer" }}>✕</button>
            </div>
            <div onClick={() => { setTeam(null); setPicker(false); }} style={{ padding: 10, borderRadius: 8, border: `1px solid ${!team?"#00B2A9":"rgba(255,255,255,.08)"}`, background: !team?"rgba(0,178,169,.1)":"rgba(255,255,255,.02)", cursor: "pointer", textAlign: "center", marginBottom: 12, fontSize: 13 }}>🏀 All Teams</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 6 }}>
              {Object.entries(TEAMS).map(([code, t]) => (
                <div key={code} onClick={() => { setTeam(code); setPicker(false); }} style={{ padding: 10, borderRadius: 8, border: `1px solid ${team===code?"#00B2A9":"rgba(255,255,255,.06)"}`, background: team===code?"rgba(0,178,169,.1)":"rgba(255,255,255,.02)", cursor: "pointer", textAlign: "center" }}>
                  <div style={{ width: 14, height: 14, borderRadius: "50%", background: t.color, margin: "0 auto 4px", border: `2px solid ${t.accent}` }} />
                  <div style={{ fontWeight: 700, fontSize: 12 }}>{code}</div>
                  <div style={{ fontSize: 9, color: "rgba(248,246,240,.35)" }}>{t.name.split(" ").slice(-1)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
