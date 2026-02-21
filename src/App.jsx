import { useState, useEffect, useRef, useMemo, useCallback } from "react";

// ════════════════════════════════════════════════════════════════════════
//  NBA VAULT — The Ultimate Basketball Knowledge Experience
//  250 Players · 6 Game Modes · 7 Eras · Deep Analysis · Team Curation
// ════════════════════════════════════════════════════════════════════════

// ── ALL 250 PLAYERS: [rank,name,team,allTeams,pos,ht,years,ppg,rpg,apg,spg,bpg,rings,fmvp,mvp,allStar,allNBA,allDef,dpoy,roy,mip,6moy,scorTitles,draftPick,college,hof,intl,era,archetype,tier] ──
const D=[[1,"Michael Jordan","Chicago Bulls","CHI/WAS","SG","6-6","1984-2003",30.1,6.2,5.3,2.3,0.8,6,6,5,14,11,9,1,1,0,0,10,3,"North Carolina",1,0,"1988-1998","Two-Way Scorer",1],[2,"LeBron James","Los Angeles Lakers","CLE/MIA/LAL","SF","6-9","2003-present",27.1,7.5,7.4,1.5,0.8,4,4,4,20,20,6,0,1,0,0,1,1,"High School",0,0,"2004-Present","Point Forward",1],[3,"Kareem Abdul-Jabbar","Los Angeles Lakers","MIL/LAL","C","7-2","1969-1989",24.6,11.2,3.6,0.9,2.6,6,2,6,19,15,11,0,1,0,0,2,1,"UCLA",1,0,"1979-1988","Dominant Center",1],[4,"Magic Johnson","Los Angeles Lakers","LAL","PG","6-9","1979-1996",19.5,7.2,11.2,1.9,0.4,5,3,3,12,10,0,0,0,0,0,0,1,"Michigan State",1,0,"1979-1988","Playmaker",1],[5,"Bill Russell","Boston Celtics","BOS","C","6-10","1956-1969",15.1,22.5,4.3,0,0,11,0,5,12,11,1,0,0,0,0,0,0,"San Francisco",1,0,"Pre-1979","Defensive Anchor",1],[6,"Wilt Chamberlain","Philadelphia 76ers","PHI/LAL/SFW","C","7-1","1959-1973",30.1,22.9,4.4,0,0,2,0,4,13,10,2,0,0,0,0,7,0,"Kansas",1,0,"Pre-1979","Dominant Center",1],[7,"Larry Bird","Boston Celtics","BOS","SF","6-9","1979-1992",24.3,10.0,6.3,1.7,0.8,3,2,3,12,10,3,0,1,0,0,0,6,"Indiana State",1,0,"1979-1988","Complete Forward",1],[8,"Tim Duncan","San Antonio Spurs","SAS","PF","6-11","1997-2016",19.0,10.8,3.0,0.7,2.2,5,3,2,15,15,15,0,1,0,0,0,1,"Wake Forest",1,0,"1998-2004","Two-Way Big",1],[9,"Shaquille O'Neal","Los Angeles Lakers","ORL/LAL/MIA/PHX/CLE/BOS","C","7-1","1992-2011",23.7,10.9,2.5,0.6,2.3,4,3,1,15,14,3,0,1,0,0,2,1,"LSU",1,0,"1988-1998","Dominant Center",1],[10,"Kobe Bryant","Los Angeles Lakers","LAL","SG","6-6","1996-2016",25.0,5.2,4.7,1.4,0.5,5,2,1,18,15,12,0,0,0,0,2,13,"High School",1,0,"1998-2004","Two-Way Scorer",1],[11,"Hakeem Olajuwon","Houston Rockets","HOU/TOR","C","7-0","1984-2002",21.8,11.1,2.5,1.7,3.1,2,2,1,12,12,9,2,0,0,0,2,1,"Houston",1,0,"1988-1998","Two-Way Big",1],[12,"Oscar Robertson","Milwaukee Bucks","CIN/MIL","PG","6-5","1960-1974",25.7,7.5,9.5,0,0,1,0,1,12,11,0,0,1,0,0,6,1,"Cincinnati",1,0,"Pre-1979","Complete Guard",1],[13,"Kevin Durant","Phoenix Suns","OKC/GSW/BKN/PHX","SF","6-10","2007-present",27.3,7.0,4.4,1.1,1.1,2,2,1,14,10,0,0,1,0,0,4,2,"Texas",0,0,"2004-Present","Scoring Wing",1],[14,"Jerry West","Los Angeles Lakers","LAL","SG","6-3","1960-1974",27.0,5.8,6.7,0,0,1,1,0,14,12,5,0,0,0,0,1,2,"West Virginia",1,0,"Pre-1979","Complete Guard",1],[15,"Stephen Curry","Golden State Warriors","GSW","PG","6-2","2009-present",24.8,4.7,6.4,1.4,0.2,4,1,2,10,10,0,0,0,0,0,2,7,"Davidson",0,0,"2014-Present","Shooter",1],[16,"Moses Malone","Houston Rockets","HOU/PHI/WAS/ATL/MIL/SAS","C","6-10","1974-1995",20.3,12.2,1.4,0.8,1.3,1,1,3,12,8,2,0,0,0,0,1,0,"High School",1,0,"1979-1988","Scorer/Rebounder",2],[17,"Julius Erving","Philadelphia 76ers","PHI","SF","6-7","1976-1987",22.0,6.7,3.9,1.8,1.5,1,1,1,11,7,0,0,0,0,0,1,0,"Massachusetts",1,0,"1979-1988","Athletic Wing",2],[18,"Nikola Jokic","Denver Nuggets","DEN","C","6-11","2015-present",24.9,11.8,7.3,1.3,0.7,1,1,3,6,7,0,0,0,0,0,1,41,"International",0,1,"2014-Present","Playmaking Center",2],[19,"Karl Malone","Utah Jazz","UTA/LAL","PF","6-9","1985-2004",25.0,10.1,3.6,1.4,0.8,0,0,2,14,14,4,0,0,0,0,2,13,"Louisiana Tech",1,0,"1988-1998","Scorer/Rebounder",2],[20,"Giannis Antetokounmpo","Milwaukee Bucks","MIL","PF","6-11","2013-present",23.4,9.8,4.9,1.1,1.3,1,1,2,7,8,5,1,0,1,0,0,15,"International",0,1,"2014-Present","Unicorn",2],[21,"Charles Barkley","Phoenix Suns","PHI/PHX/HOU","PF","6-6","1984-2000",22.1,11.7,3.9,1.5,0.8,0,0,1,11,11,0,0,0,0,0,0,5,"Auburn",1,0,"1988-1998","Undersized Power",2],[22,"Dirk Nowitzki","Dallas Mavericks","DAL","PF","7-0","1998-2019",20.7,7.5,2.4,0.8,0.8,1,1,1,14,12,0,0,0,0,0,0,9,"International",1,1,"1998-2004","Stretch Big",2],[23,"John Stockton","Utah Jazz","UTA","PG","6-1","1984-2003",13.1,2.7,10.5,2.2,0.2,0,0,0,10,11,5,0,0,0,0,0,16,"Gonzaga",1,0,"1988-1998","Playmaker/Defender",2],[24,"David Robinson","San Antonio Spurs","SAS","C","7-1","1989-2003",21.1,10.6,2.5,1.4,2.9,2,0,1,10,10,8,1,1,0,0,1,1,"Navy",1,0,"1988-1998","Two-Way Big",2],[25,"Kevin Garnett","Minnesota Timberwolves","MIN/BOS/BKN","PF","6-11","1995-2016",17.8,10.0,3.7,1.3,1.4,1,0,1,15,9,12,1,0,0,0,0,5,"High School",1,0,"1998-2004","Two-Way Big",2],[26,"Allen Iverson","Philadelphia 76ers","PHI/DEN/DET/MEM","SG","6-0","1996-2010",26.7,3.7,6.2,2.2,0.2,0,0,1,11,7,0,0,1,0,0,4,1,"Georgetown",1,0,"1998-2004","Crossover King",3],[27,"Isiah Thomas","Detroit Pistons","DET","PG","6-1","1981-1994",19.2,3.6,9.3,1.9,0.3,2,1,0,12,5,0,0,0,0,0,0,2,"Indiana",1,0,"1979-1988","Tough Playmaker",3],[28,"Scottie Pippen","Chicago Bulls","CHI/POR/HOU","SF","6-8","1987-2004",16.1,6.4,5.2,2.0,0.8,6,0,0,7,7,10,0,0,0,0,0,5,"Central Arkansas",1,0,"1988-1998","Two-Way Wing",3],[29,"Dwyane Wade","Miami Heat","MIA/CHI/CLE","SG","6-4","2003-2019",22.0,4.7,5.4,1.5,0.8,3,1,0,13,8,3,0,0,0,0,1,5,"Marquette",0,0,"2004-Present","Two-Way Scorer",3],[30,"Patrick Ewing","New York Knicks","NYK/SEA/ORL","C","7-0","1985-2002",21.0,9.8,1.9,1.0,2.4,0,0,0,11,7,3,0,1,0,0,0,1,"Georgetown",1,0,"1988-1998","Dominant Center",3],[31,"Bob Pettit","Atlanta Hawks","STL","PF","6-9","1954-1965",26.4,16.2,3.0,0,0,1,0,2,11,11,0,0,1,0,0,2,2,"LSU",1,0,"Pre-1979","Athletic Wing",3],[32,"Luka Doncic","Dallas Mavericks","DAL","PG","6-7","2018-present",28.7,8.3,8.3,1.1,0.4,0,0,0,5,6,0,0,1,0,0,1,3,"International",0,1,"2014-Present","Playmaking Scorer",3],[33,"Kawhi Leonard","LA Clippers","SAS/TOR/LAC","SF","6-7","2011-present",20.0,6.4,3.0,1.7,0.5,2,2,0,5,5,7,2,0,0,0,0,15,"San Diego State",0,0,"2014-Present","Two-Way Wing",3],[34,"Steve Nash","Phoenix Suns","PHX/DAL/LAL","PG","6-3","1996-2015",14.3,3.0,8.5,0.7,0.1,0,0,2,8,7,0,0,0,0,0,0,15,"Santa Clara",1,1,"2004-Present","Playmaker",3],[35,"Jason Kidd","Brooklyn Nets","DAL/PHX/BKN","PG","6-4","1994-2013",12.6,6.3,8.7,1.9,0.3,1,0,0,10,6,9,0,1,0,0,0,2,"California",1,0,"1998-2004","Playmaker/Defender",3],[36,"Chris Paul","San Antonio Spurs","NOH/LAC/HOU/OKC/PHX/SAS","PG","6-0","2005-present",17.5,4.5,9.4,2.1,0.1,0,0,0,12,11,9,0,1,0,0,0,4,"Wake Forest",0,0,"2004-Present","Playmaker/Defender",3],[37,"Clyde Drexler","Portland Trail Blazers","POR/HOU","SG","6-7","1983-1998",20.4,6.1,5.6,2.0,0.7,1,0,0,10,5,0,0,0,0,0,0,14,"Houston",1,0,"1988-1998","Athletic Scorer",3],[38,"Elgin Baylor","Los Angeles Lakers","LAL","SF","6-5","1958-1972",27.4,13.5,4.3,0,0,0,0,0,11,10,0,0,1,0,0,0,1,"Seattle",1,0,"Pre-1979","Athletic Scorer",3],[39,"Rick Barry","Golden State Warriors","SFW/GSW/HOU","SF","6-7","1965-1980",23.2,6.5,5.1,2.0,0.5,1,1,0,8,6,0,0,1,0,0,1,2,"Miami",1,0,"Pre-1979","Complete Forward",3],[40,"Gary Payton","Seattle SuperSonics","SEA/MIL/LAL/BOS/MIA","PG","6-4","1990-2007",16.3,3.9,6.7,1.8,0.2,1,0,0,9,9,9,1,0,0,0,0,2,"Oregon State",1,0,"1988-1998","Defensive PG",3],[41,"Walt Frazier","New York Knicks","NYK/CLE","PG","6-4","1967-1980",18.9,5.9,6.1,0,0,2,0,0,7,6,7,0,0,0,0,0,5,"Southern Illinois",1,0,"Pre-1979","Two-Way Guard",3],[42,"Dennis Rodman","Chicago Bulls","DET/SAS/CHI/LAL/DAL","PF","6-7","1986-2000",7.3,13.1,1.8,0.7,0.6,5,0,0,2,2,8,2,0,0,0,0,27,"SE Oklahoma State",1,0,"1988-1998","Rebounder/Defender",3],[43,"John Havlicek","Boston Celtics","BOS","SF","6-5","1962-1978",20.8,6.3,4.8,0,0,8,1,0,13,11,8,0,0,0,0,0,9,"Ohio State",1,0,"Pre-1979","Two-Way Wing",3],[44,"Ray Allen","Boston Celtics","MIL/SEA/BOS/MIA","SG","6-5","1996-2014",18.9,4.1,3.4,1.1,0.2,2,0,0,10,2,0,0,0,0,0,0,5,"Connecticut",1,0,"1998-2004","Shooter",3],[45,"Reggie Miller","Indiana Pacers","IND","SG","6-7","1987-2005",18.2,3.0,3.0,1.1,0.2,0,0,0,5,3,0,0,0,0,0,0,11,"UCLA",1,0,"1988-1998","Shooter",3],[46,"James Harden","Houston Rockets","OKC/HOU/BKN/PHI/LAC","SG","6-5","2009-present",24.1,5.3,7.0,1.5,0.5,0,0,1,10,7,0,0,0,0,1,3,3,"Arizona State",0,0,"2014-Present","Volume Scorer",3],[47,"Dominique Wilkins","Atlanta Hawks","ATL/LAC/BOS/SAS/ORL","SF","6-8","1982-1999",24.8,6.7,2.5,1.3,0.6,0,0,0,9,7,0,0,0,0,0,1,3,"Georgia",1,0,"1988-1998","Athletic Scorer",3],[48,"Kevin McHale","Boston Celtics","BOS","PF","6-10","1980-1993",17.9,7.3,1.7,0.3,1.7,3,0,0,7,7,6,0,0,0,1,0,3,"Minnesota",1,0,"1979-1988","Post Scorer",3],[49,"Elvin Hayes","Washington Wizards","SD/BAL/WAS/HOU","PF","6-9","1968-1984",21.0,12.5,1.8,0,0,1,0,0,12,6,2,0,0,0,0,3,1,"Houston",1,0,"Pre-1979","Scorer/Rebounder",3],[50,"Russell Westbrook","Oklahoma City Thunder","OKC/HOU/WAS/LAL/LAC/DEN","PG","6-3","2008-present",22.2,7.4,8.5,1.6,0.3,0,0,1,9,9,0,0,0,0,0,0,4,"UCLA",0,0,"2014-Present","Triple-Double Guard",4],[51,"Nate Archibald","Boston Celtics","KCO/BOS/MIL","PG","6-1","1970-1984",18.8,2.3,7.4,1.1,0.1,1,0,0,6,5,0,0,0,0,0,1,19,"UTEP",1,0,"Pre-1979","Scoring PG",4],[52,"Pete Maravich","Atlanta Hawks","ATL/NOH/BOS","SG","6-5","1970-1980",24.2,4.2,5.4,1.4,0.1,0,0,0,5,4,0,0,0,0,0,1,3,"LSU",1,0,"Pre-1979","Creative Scorer",4],[53,"George Gervin","San Antonio Spurs","SAS/CHI","SG","6-7","1976-1986",25.1,4.6,2.6,1.2,1.0,0,0,0,9,7,0,0,0,0,0,4,0,"Eastern Michigan",1,0,"1979-1988","Scoring Guard",4],[54,"Tracy McGrady","Orlando Magic","TOR/ORL/HOU/NYK/DET/ATL/SAS","SG","6-8","1997-2013",19.6,5.6,4.4,1.2,0.9,0,0,0,7,7,0,0,0,0,0,2,9,"High School",1,0,"1998-2004","Explosive Scorer",4],[55,"Carmelo Anthony","New York Knicks","DEN/NYK/OKC/HOU/POR/LAL","SF","6-7","2003-2023",22.5,6.2,2.7,1.0,0.5,0,0,0,10,6,0,0,0,0,0,0,3,"Syracuse",0,0,"2004-Present","Volume Scorer",4],[56,"Paul Pierce","Boston Celtics","BOS/BKN/WAS/LAC","SF","6-7","1998-2017",19.7,5.6,3.5,1.3,0.6,1,1,0,10,4,0,0,0,0,0,0,10,"Kansas",1,0,"1998-2004","Clutch Scorer",4],[57,"Dwight Howard","Orlando Magic","ORL/LAL/HOU/ATL/WAS/PHI","C","6-10","2004-2024",15.7,11.8,1.4,0.9,1.8,1,0,0,8,8,5,3,0,0,0,0,1,"High School",0,0,"2004-Present","Defensive Center",4],[58,"Dikembe Mutombo","Atlanta Hawks","DEN/ATL/PHI/BKN/HOU","C","7-2","1991-2009",9.8,10.3,1.0,0.4,2.8,0,0,0,8,3,6,4,0,0,0,0,4,"Georgetown",1,0,"1988-1998","Shot Blocker",4],[59,"Bob Cousy","Boston Celtics","BOS/CIN","PG","6-1","1950-1970",18.4,5.2,7.5,0,0,6,0,1,13,12,0,0,0,0,0,0,0,"Holy Cross",1,0,"Pre-1979","Playmaker",4],[60,"Willis Reed","New York Knicks","NYK","C","6-9","1964-1974",18.7,12.9,1.8,0,0,2,2,1,7,5,1,0,1,0,0,0,8,"Grambling State",1,0,"Pre-1979","Two-Way Big",4],[61,"Alonzo Mourning","Miami Heat","CHA/MIA/BKN","C","6-10","1992-2008",17.1,8.5,1.1,0.5,2.8,1,0,0,7,2,2,2,0,0,0,0,2,"Georgetown",1,0,"1988-1998","Defensive Center",4],[62,"Dave Cowens","Boston Celtics","BOS/MIL","C","6-9","1970-1983",17.6,13.6,3.8,1.1,0.9,2,0,1,7,3,3,0,1,0,0,0,4,"Florida State",1,0,"Pre-1979","Undersized Center",4],[63,"Joel Embiid","Philadelphia 76ers","PHI","C","7-0","2016-present",27.9,11.2,3.6,0.9,1.7,0,0,1,7,5,3,0,0,0,0,1,3,"Kansas",0,0,"2014-Present","Dominant Center",4],[64,"Anthony Davis","Los Angeles Lakers","NOP/LAL","PF","6-10","2012-present",24.0,10.5,2.3,1.3,2.3,1,0,0,9,4,4,0,0,0,0,0,1,"Kentucky",0,0,"2014-Present","Two-Way Athletic Big",4],[65,"Paul George","Philadelphia 76ers","IND/OKC/LAC/PHI","SF","6-8","2010-present",20.8,6.3,3.5,1.6,0.4,0,0,0,9,6,4,0,0,1,0,0,10,"Fresno State",0,0,"2014-Present","Two-Way Wing",4],[66,"Ben Wallace","Detroit Pistons","WAS/ORL/DET/CHI/CLE","C","6-9","1996-2012",5.7,9.6,1.3,1.3,2.0,1,0,0,4,3,6,4,0,0,0,0,0,"Virginia Union",0,0,"1998-2004","Undrafted Star",4],[67,"George Mikan","Los Angeles Lakers","LAL","C","6-10","1948-1956",23.1,13.4,2.8,0,0,5,0,0,4,6,0,0,0,0,0,3,1,"DePaul",1,0,"Pre-1979","Pioneer Center",4],[68,"Manu Ginobili","San Antonio Spurs","SAS","SG","6-6","2002-2018",13.3,3.5,3.8,1.3,0.3,4,0,0,2,2,0,0,0,0,1,0,57,"International",1,1,"2004-Present","Crafty Wing",4],[69,"Pau Gasol","Los Angeles Lakers","MEM/LAL/CHI/SAS/MIL","PF","7-0","2001-2019",17.0,9.2,3.2,0.5,1.6,2,0,0,6,4,0,0,1,0,0,0,3,"International",1,1,"2004-Present","Skilled Big",4],[70,"Vince Carter","Toronto Raptors","TOR/BKN/ORL/PHX/DAL/MEM/SAC/ATL","SG","6-6","1998-2020",16.7,4.4,3.2,1.0,0.5,0,0,0,8,2,0,0,1,0,0,0,5,"North Carolina",0,0,"1998-2004","Athletic Scorer",4],[71,"Tony Parker","San Antonio Spurs","SAS/CHA","PG","6-2","2001-2019",15.5,2.7,5.6,0.7,0.1,4,1,0,6,4,0,0,0,0,0,0,28,"International",1,1,"2004-Present","Speed PG",4],[72,"Kyrie Irving","Dallas Mavericks","CLE/BOS/BKN/DAL","PG","6-2","2011-present",23.6,3.9,5.7,1.3,0.3,1,0,0,8,4,0,0,1,0,0,0,1,"Duke",0,0,"2014-Present","Scoring PG",4],[73,"Robert Parish","Boston Celtics","GSW/BOS/CHA/CHI","C","7-0","1976-1997",14.5,9.1,1.4,0.7,1.5,4,0,0,9,2,0,0,0,0,0,0,8,"Centenary",1,0,"1979-1988","Durable Center",5],[74,"Arvydas Sabonis","Portland Trail Blazers","POR","C","7-3","1995-2003",12.0,7.3,2.1,0.8,1.1,0,0,0,1,0,0,0,0,0,0,0,24,"International",1,1,"1988-1998","Skilled Center",5],[75,"Dave DeBusschere","New York Knicks","DET/NYK","SF","6-6","1962-1974",16.1,11.0,2.9,0,0,2,0,0,8,1,6,0,0,0,0,0,0,"Detroit",1,0,"Pre-1979","Defensive Forward",5],[76,"Bill Walton","Portland Trail Blazers","POR/LAC/BOS","C","6-11","1974-1987",13.3,10.5,3.4,0.8,2.2,2,1,1,2,2,2,0,0,0,1,0,1,"UCLA",1,0,"1979-1988","Passing Center",5],[77,"Yao Ming","Houston Rockets","HOU","C","7-6","2002-2011",19.0,9.2,1.6,0.4,1.9,0,0,0,8,5,0,0,0,0,0,0,1,"International",1,1,"2004-Present","Tall Center",5],[78,"Chris Bosh","Miami Heat","TOR/MIA","PF","6-11","2003-2016",19.2,8.5,2.0,0.8,1.0,2,0,0,11,1,0,0,0,0,0,0,4,"Georgia Tech",0,0,"2004-Present","Stretch Big",5],[79,"Wes Unseld","Washington Wizards","BAL/WAS","C","6-7","1968-1981",10.8,14.0,3.9,0,0,1,1,1,5,1,0,0,1,0,0,0,2,"Louisville",1,0,"Pre-1979","Undersized Rebounder",5],[80,"Sidney Moncrief","Milwaukee Bucks","MIL/ATL","SG","6-3","1979-1991",15.6,4.7,3.6,1.2,0.4,0,0,0,5,5,5,2,0,0,0,0,5,"Arkansas",1,0,"1979-1988","Two-Way Guard",5],[81,"Damian Lillard","Milwaukee Bucks","POR/MIL","PG","6-2","2012-present",24.7,4.2,6.7,0.9,0.3,0,0,0,7,7,0,0,1,0,0,0,6,"Weber State",0,0,"2014-Present","Clutch PG",5],[82,"Nate Thurmond","Golden State Warriors","SFW/GSW/CHI/CLE","C","6-11","1963-1977",15.0,15.0,2.7,0,0,0,0,0,7,3,2,0,0,0,0,0,3,"Bowling Green",1,0,"Pre-1979","Two-Way Center",5],[83,"Bob McAdoo","Los Angeles Lakers","BUF/NYK/BOS/DET/LAL/PHI","C","6-9","1972-1986",22.1,9.4,2.3,1.0,1.5,2,0,0,5,5,0,0,1,0,0,3,2,"North Carolina",1,0,"Pre-1979","Scoring Center",5],[84,"Mark Eaton","Utah Jazz","UTA","C","7-4","1982-1993",6.0,7.9,0.6,0.3,3.5,0,0,0,1,1,5,2,0,0,0,0,72,"UCLA",0,0,"1979-1988","Shot Blocker",5],[85,"Rudy Gobert","Minnesota Timberwolves","UTA/MIN","C","7-1","2013-present",11.7,11.6,1.1,0.6,2.1,0,0,0,3,2,7,4,0,0,0,0,27,"International",0,1,"2014-Present","Rim Protector",5],[86,"Jimmy Butler","Miami Heat","CHI/MIN/PHI/MIA","SF","6-5","2011-present",17.9,5.4,4.4,1.5,0.4,0,0,0,6,5,2,0,0,1,0,0,30,"Marquette",0,0,"2014-Present","Two-Way Wing",5],[87,"Dennis Johnson","Boston Celtics","SEA/PHX/BOS","SG","6-4","1976-1990",14.1,3.9,5.0,1.3,0.7,3,1,0,5,5,9,0,0,0,0,0,29,"Pepperdine",1,0,"1979-1988","Defensive Guard",5],[88,"Sam Jones","Boston Celtics","BOS","SG","6-4","1957-1969",17.7,4.9,2.5,0,0,10,0,0,5,3,0,0,0,0,0,0,8,"NC Central",1,0,"Pre-1979","Clutch Guard",5],[89,"Alex English","Denver Nuggets","MIL/IND/DEN/DAL","SF","6-7","1976-1991",21.5,5.5,3.6,0.9,0.7,0,0,0,8,3,0,0,0,0,0,1,23,"South Carolina",1,0,"1979-1988","Scoring Wing",5],[90,"Manute Bol","Washington Wizards","WAS/GSW/PHI/MIA","C","7-7","1985-1995",2.6,4.2,0.3,0.3,3.3,0,0,0,0,0,0,0,0,0,0,0,31,"Bridgeport",0,0,"1979-1988","Shot Blocker",5],[91,"Gheorghe Muresan","Washington Wizards","WAS/BKN","C","7-7","1993-2000",9.8,6.4,0.5,0.2,1.5,0,0,0,0,0,0,0,0,1,0,0,30,"International",0,1,"1988-1998","Tall Center",5],[92,"Bernard King","New York Knicks","NJN/UTA/GSW/NYK/WAS","SF","6-7","1977-1993",22.5,5.8,3.3,0.9,0.3,0,0,0,4,4,0,0,0,0,0,1,7,"Tennessee",1,0,"1979-1988","Pure Scorer",5],[93,"Muggsy Bogues","Charlotte Hornets","WAS/CHA/GSW/TOR","PG","5-3","1987-2001",7.7,2.6,7.6,1.5,0.1,0,0,0,0,0,0,0,0,0,0,0,12,"Wake Forest",0,0,"1988-1998","Playmaker",5],[94,"Spud Webb","Atlanta Hawks","ATL/SAC/MIN/ORL","PG","5-6","1985-1998",9.9,2.1,5.3,0.9,0.1,0,0,0,0,0,0,0,0,0,0,0,87,"NC State",0,0,"1988-1998","Tiny Dunker",5],[95,"Victor Wembanyama","San Antonio Spurs","SAS","C","7-4","2023-present",21.4,10.5,3.8,1.0,3.6,0,0,0,1,2,2,1,1,0,0,0,1,"International",0,1,"2014-Present","Unicorn",5],[96,"Robert Horry","Houston Rockets","HOU/PHX/LAL/SAS","PF","6-10","1992-2008",7.0,4.8,2.1,1.0,0.9,7,0,0,0,0,0,0,0,0,0,0,11,"Alabama",0,0,"1988-1998","Clutch Role Player",5],[97,"Toni Kukoc","Chicago Bulls","CHI/MIL/ATL","SF","6-11","1993-2006",11.6,4.2,3.7,1.0,0.4,3,0,0,0,0,0,0,0,0,1,0,29,"International",0,1,"1988-1998","Versatile Forward",5],[98,"Mahmoud Abdul-Rauf","Denver Nuggets","DEN/SAC/VAN","PG","6-1","1990-2001",14.6,1.9,3.5,1.0,0.1,0,0,0,0,0,0,0,0,1,0,0,3,"LSU",0,0,"1988-1998","Scoring PG",5],[99,"World B. Free","San Diego Clippers","PHI/SD/GSW/CLE/PHI/HOU","SG","6-3","1975-1988",20.3,3.7,4.0,1.4,0.2,0,0,0,1,1,0,0,0,0,0,1,23,"Guilford",1,0,"1979-1988","Scoring Guard",5],[100,"Drazen Petrovic","Brooklyn Nets","POR/BKN","SG","6-5","1989-1993",15.4,2.4,2.4,0.8,0.1,0,0,0,0,1,0,0,0,0,0,0,60,"International",1,1,"1988-1998","Shooter",5],[101,"Amar'e Stoudemire","Phoenix Suns","PHX/NYK/DAL/MIA","PF","6-10","2002-2016",18.9,7.8,1.4,0.8,1.3,0,0,0,6,5,0,0,1,0,0,0,9,"High School",0,0,"2004-Present","Athletic Big",6],[102,"Derrick Rose","Chicago Bulls","CHI/NYK/CLE/MIN/DET/MEM","PG","6-2","2008-2022",17.4,3.2,5.6,0.8,0.3,0,0,1,3,3,0,0,1,0,0,0,1,"Memphis",0,0,"2014-Present","Athletic PG",6],[103,"Chauncey Billups","Detroit Pistons","BOS/TOR/DEN/MIN/DET/NYK/LAC","PG","6-3","1997-2014",15.2,2.9,5.4,0.9,0.2,1,1,0,5,3,0,0,0,0,0,0,3,"Colorado",0,0,"1998-2004","Scorer",6],[104,"Chris Webber","Sacramento Kings","GSW/WAS/SAC/PHI/DET","PF","6-9","1993-2008",20.7,9.8,4.2,1.4,1.4,0,0,0,5,5,0,0,1,0,0,0,1,"Michigan",1,0,"1998-2004","Versatile Big",6],[105,"Draymond Green","Golden State Warriors","GSW","PF","6-6","2012-present",8.7,7.0,5.4,1.4,1.0,4,0,0,4,2,3,1,0,0,0,0,35,"Michigan State",0,0,"2014-Present","Defensive Specialist",6],[106,"Horace Grant","Chicago Bulls","CHI/ORL/SEA/LAL","PF","6-10","1987-2004",11.2,8.1,2.4,0.8,0.9,4,0,0,1,1,0,0,0,0,0,0,10,"Clemson",0,0,"1988-1998","Blue-Collar PF",6],[107,"Joe Dumars","Detroit Pistons","DET","SG","6-3","1985-1999",16.1,2.2,4.5,0.9,0.1,2,1,0,6,4,4,0,0,0,0,0,18,"McNeese State",1,0,"1988-1998","Two-Way Guard",6],[108,"Bill Laimbeer","Detroit Pistons","CLE/DET","C","6-11","1980-1994",12.9,9.7,2.0,0.5,0.9,2,0,0,4,0,0,0,0,0,0,0,65,"Notre Dame",0,0,"1979-1988","Stretch Center",6],[109,"Artis Gilmore","San Antonio Spurs","CHI/SAS/BOS","C","7-2","1976-1988",17.1,10.1,2.3,0.8,2.2,0,0,0,6,5,2,0,0,0,0,0,0,"Jacksonville",1,0,"1979-1988","Dominant Center",6],[110,"Tim Hardaway","Golden State Warriors","GSW/MIA/DAL/DEN/IND","PG","6-0","1989-2003",17.7,3.3,8.2,1.6,0.2,0,0,0,5,5,0,0,0,0,0,0,14,"UTEP",0,0,"1988-1998","Crossover PG",6],[111,"Alvin Robertson","San Antonio Spurs","SAS/MIL/DET/TOR","SG","6-4","1984-1996",14.0,4.9,4.7,2.7,0.3,0,0,0,4,1,4,0,0,0,0,0,7,"Arkansas",0,0,"1988-1998","Two-Way Guard",6],[112,"Bob Lanier","Detroit Pistons","DET/MIL","C","6-11","1970-1984",20.1,10.1,3.1,0.9,1.5,0,0,0,8,1,0,0,0,0,0,0,1,"St. Bonaventure",1,0,"Pre-1979","Traditional Center",6],[113,"Adrian Dantley","Utah Jazz","BUF/IND/LAL/UTA/DET/DAL/MIL","SF","6-5","1976-1991",24.3,5.7,3.0,0.9,0.1,0,0,0,6,2,0,0,1,0,0,2,6,"Notre Dame",1,0,"1979-1988","Pure Scorer",6],[114,"Michael Cooper","Los Angeles Lakers","LAL","SG","6-5","1978-1990",8.9,3.2,4.2,1.2,0.7,5,0,0,0,0,8,1,0,0,0,0,60,"New Mexico",0,0,"1979-1988","Defensive Specialist",6],[115,"Mark Price","Cleveland Cavaliers","CLE/WAS/GSW/ORL","PG","6-0","1986-1998",15.2,2.6,6.7,1.2,0.1,0,0,0,4,4,0,0,0,0,0,0,25,"Georgia Tech",0,0,"1988-1998","Shooter",6],[116,"Steve Kerr","Chicago Bulls","PHX/CLE/ORL/CHI/SAS","PG","6-3","1988-2003",6.0,1.2,1.8,0.5,0.0,5,0,0,0,0,0,0,0,0,0,0,50,"Arizona",0,0,"1988-1998","Clutch Role Player",6],[117,"Derek Fisher","Los Angeles Lakers","LAL/GSW/UTA/OKC/DAL","PG","6-1","1996-2014",8.3,2.1,3.0,0.9,0.1,5,0,0,0,0,0,0,0,0,0,0,24,"UALR",0,0,"1998-2004","Clutch Role Player",6],[118,"Bruce Bowen","San Antonio Spurs","BOS/MIA/PHI/SAS","SF","6-7","1997-2009",6.1,2.8,1.2,0.8,0.4,3,0,0,0,0,8,0,0,0,0,0,0,"Cal State Fullerton",0,0,"1998-2004","Defensive Specialist",6],[119,"Grant Hill","Detroit Pistons","DET/ORL/PHX/LAC","SF","6-8","1994-2013",16.7,6.0,4.1,1.2,0.5,0,0,0,7,5,0,0,1,0,0,0,3,"Duke",1,0,"1988-1998","Versatile Forward",6],[120,"Bob Dandridge","Milwaukee Bucks","MIL/WAS","SF","6-6","1969-1982",18.5,6.8,3.4,0,0,2,0,0,4,4,0,0,0,0,0,0,0,"Norfolk State",1,0,"Pre-1979","Skilled Scorer",6],[121,"Penny Hardaway","Orlando Magic","ORL/PHX/NYK/MIA","PG","6-7","1993-2007",15.2,4.5,5.0,1.3,0.5,0,0,0,4,4,0,0,0,0,0,0,3,"Memphis",0,0,"1988-1998","Point Forward",6],[122,"Jayson Tatum","Boston Celtics","BOS","SF","6-8","2017-present",23.1,7.2,4.6,1.1,0.7,1,0,0,5,5,2,0,0,0,0,0,3,"Duke",0,0,"2014-Present","Scoring Wing",6],[123,"Jaylen Brown","Boston Celtics","BOS","SG","6-6","2016-present",19.5,5.6,3.0,1.1,0.4,1,1,0,3,2,1,0,0,0,0,0,3,"California",0,0,"2014-Present","Two-Way Wing",6],[124,"Jalen Brunson","New York Knicks","DAL/NYK","PG","6-2","2018-present",19.8,3.5,6.1,0.7,0.1,0,0,0,1,2,0,0,0,0,0,0,33,"Villanova",0,0,"2014-Present","Scoring PG",6],[125,"Shai Gilgeous-Alexander","Oklahoma City Thunder","LAC/OKC","SG","6-6","2018-present",24.2,5.1,5.5,1.7,0.8,0,0,0,3,3,0,0,0,0,0,0,11,"Kentucky",0,0,"2014-Present","Midrange Scorer",6],[126,"Tyrese Haliburton","Indiana Pacers","SAC/IND","PG","6-5","2020-present",17.5,3.8,9.0,1.6,0.6,0,0,0,2,1,0,0,0,0,0,0,12,"Iowa State",0,0,"2014-Present","Playmaker",6],[127,"Bam Adebayo","Miami Heat","MIA","C","6-9","2017-present",16.6,10.0,3.4,1.1,0.8,0,0,0,3,2,4,0,0,0,0,0,14,"Kentucky",0,0,"2014-Present","Versatile Big",6],[128,"Trae Young","Atlanta Hawks","ATL","PG","6-1","2018-present",25.3,3.7,9.5,0.9,0.2,0,0,0,3,1,0,0,0,0,0,0,5,"Oklahoma",0,0,"2014-Present","Scoring Playmaker",6],[129,"Ja Morant","Memphis Grizzlies","MEM","PG","6-3","2019-present",22.5,5.9,6.7,0.9,0.3,0,0,0,2,2,0,0,1,0,0,0,2,"Murray State",0,0,"2014-Present","Athletic PG",6],[130,"Zion Williamson","New Orleans Pelicans","NOP","PF","6-6","2019-present",25.0,7.0,3.6,0.7,0.6,0,0,0,1,1,0,0,0,0,0,0,1,"Duke",0,0,"2014-Present","Undersized Power",6],[131,"Donovan Mitchell","Cleveland Cavaliers","UTA/CLE","SG","6-1","2017-present",24.0,4.4,4.8,1.4,0.3,0,0,0,3,1,0,0,0,0,0,0,13,"Louisville",0,0,"2014-Present","Scoring Guard",6],[132,"Pascal Siakam","Indiana Pacers","TOR/IND","PF","6-8","2016-present",17.3,6.7,3.6,0.9,0.6,1,0,0,1,2,0,0,0,1,0,0,27,"New Mexico State",0,0,"2014-Present","Versatile Forward",6],[133,"LaMarcus Aldridge","San Antonio Spurs","POR/SAS/BKN","PF","6-11","2006-2021",19.4,8.2,2.0,0.6,1.1,0,0,0,7,5,0,0,0,0,0,0,2,"Texas",0,0,"2004-Present","Midrange Scorer",6],[134,"Deron Williams","Brooklyn Nets","UTA/BKN/DAL/CLE","PG","6-3","2005-2017",16.3,3.1,8.1,1.0,0.2,0,0,0,3,3,0,0,0,0,0,0,3,"Illinois",0,0,"2004-Present","Scoring PG",6],[135,"Al Horford","Boston Celtics","ATL/BOS/PHI/OKC","C","6-9","2007-present",13.5,8.2,3.3,0.7,1.1,1,0,0,5,1,1,0,0,0,0,0,3,"Florida",0,1,"2014-Present","Stretch Center",6],[136,"DeMar DeRozan","Sacramento Kings","TOR/SAS/CHI/SAC","SG","6-6","2009-present",21.4,4.4,4.2,0.9,0.3,0,0,0,6,3,0,0,0,0,0,0,9,"USC",0,0,"2014-Present","Midrange Scorer",6],[137,"Jrue Holiday","Boston Celtics","PHI/NOP/MIL/POR/BOS","PG","6-3","2009-present",15.6,4.2,6.4,1.4,0.5,2,0,0,2,1,5,0,0,0,0,0,17,"UCLA",0,0,"2014-Present","Two-Way Guard",6],[138,"Rajon Rondo","Boston Celtics","BOS/DAL/SAC/CHI/NOP/LAL/ATL/LAC/CLE/LAL","PG","6-1","2006-2022",10.2,4.7,8.3,1.6,0.2,2,0,0,4,0,3,0,0,0,0,0,21,"Kentucky",0,0,"2004-Present","Playmaker",6],[139,"Kyle Lowry","Toronto Raptors","MEM/HOU/TOR/MIA/PHI","PG","6-0","2006-present",14.2,4.1,6.2,1.3,0.3,1,0,0,6,1,0,0,0,0,0,0,24,"Villanova",0,0,"2014-Present","Tough PG",6],[140,"Gilbert Arenas","Washington Wizards","GSW/WAS/ORL/MEM","SG","6-4","2001-2012",20.7,3.9,5.3,1.5,0.3,0,0,0,3,3,0,0,0,1,0,0,31,"Arizona",0,0,"2004-Present","Scoring Guard",6],[141,"Shawn Kemp","Seattle SuperSonics","SEA/CLE/POR/ORL","PF","6-10","1989-2003",14.6,8.4,1.6,0.9,1.2,0,0,0,6,3,0,0,0,0,0,0,17,"High School",0,0,"1988-1998","Athletic Big",6],[142,"George McGinnis","Indiana Pacers","IND/PHI/DEN","PF","6-8","1973-1982",17.2,9.8,4.0,1.5,0.5,0,0,0,3,3,0,0,0,0,0,0,22,"Indiana",1,0,"Pre-1979","Versatile Big",6],[143,"Chet Holmgren","Oklahoma City Thunder","OKC","C","7-0","2023-present",16.5,9.0,2.8,0.7,2.6,0,0,0,0,1,1,0,1,0,0,0,2,"Gonzaga",0,0,"2014-Present","Unicorn",6],[144,"Lamar Odom","Los Angeles Lakers","LAC/MIA/LAL/DAL","SF","6-10","1999-2013",13.3,8.4,3.7,0.9,0.7,2,0,0,0,0,0,0,0,0,1,0,4,"Rhode Island",0,0,"1998-2004","Versatile Forward",6],[145,"Andre Iguodala","Golden State Warriors","PHI/DEN/GSW/MIA","SF","6-6","2004-2023",11.3,4.9,4.2,1.4,0.5,4,1,0,1,0,2,0,0,0,0,0,9,"Arizona",0,0,"2014-Present","Versatile Defender",6],[146,"Bill Sharman","Boston Celtics","BOS","SG","6-1","1950-1961",17.8,3.9,3.0,0,0,4,0,0,8,4,0,0,0,0,0,0,0,"USC",1,0,"Pre-1979","Shooter",6],[147,"Bobby Jones","Philadelphia 76ers","DEN/PHI","PF","6-9","1974-1986",12.1,5.5,2.3,1.1,0.9,1,0,0,4,3,8,0,0,0,1,0,5,"North Carolina",1,0,"1979-1988","Versatile Defender",6],[148,"Hal Greer","Philadelphia 76ers","SYR/PHI","SG","6-2","1958-1973",19.2,5.0,4.0,0,0,1,0,0,10,7,0,0,0,0,0,0,0,"Marshall",1,0,"Pre-1979","Scoring Guard",6],[149,"Caron Butler","Washington Wizards","MIA/LAL/WAS/DAL/LAC/MIL/OKC/DET/SAC/MIN","SF","6-7","2002-2016",14.1,5.2,2.4,1.3,0.3,1,0,0,2,0,0,0,0,0,0,0,10,"Connecticut",0,0,"2004-Present","Versatile Forward",6],[150,"Rick Mahorn","Detroit Pistons","WAS/DET/PHI/BKN/NJN","PF","6-10","1980-1999",6.9,6.3,0.8,0.6,0.8,2,0,0,0,0,0,0,0,0,0,0,35,"Hampton",0,0,"1979-1988","Enforcer",7],[151,"Nikola Vucevic","Chicago Bulls","PHI/ORL/CHI","C","6-11","2011-present",16.4,10.4,2.7,0.9,1.0,0,0,0,2,2,0,0,0,0,0,0,16,"USC",0,0,"2014-Present","Stretch Center",7],[152,"Dan Majerle","Phoenix Suns","PHX/CLE/MIA","SG","6-6","1988-2002",11.4,4.3,2.6,1.1,0.4,0,0,0,3,0,0,0,0,0,0,0,14,"Central Michigan",0,0,"1988-1998","Shooter",7],[153,"Marcus Camby","Denver Nuggets","TOR/NYK/DEN/LAC/POR/HOU","C","6-11","1996-2013",9.5,9.8,1.6,0.7,2.2,0,0,0,0,0,4,1,0,0,0,0,2,"Massachusetts",0,0,"1998-2004","Rim Protector",7],[154,"Ricky Pierce","Milwaukee Bucks","DET/MIL/SEA/IND/DEN/CHA/MIL","SG","6-4","1982-1998",14.0,3.0,2.3,0.9,0.1,0,0,0,0,0,0,0,0,0,2,0,18,"Rice",0,0,"1988-1998","Instant Offense",7],[155,"Kurt Thomas","New York Knicks","MIA/DAL/NYK/PHX/SEA/MIL/CHI","PF","6-9","1995-2013",8.1,6.2,0.9,0.5,0.9,0,0,0,0,0,0,0,0,0,0,0,10,"TCU",0,0,"1998-2004","Blue-Collar PF",7],[156,"Latrell Sprewell","New York Knicks","GSW/NYK/MIN","SG","6-5","1992-2005",18.3,4.1,4.0,1.3,0.3,0,0,0,4,4,0,0,0,0,0,0,24,"Alabama",0,0,"1988-1998","Athletic Scorer",7],[157,"Metta World Peace","Los Angeles Lakers","CHI/IND/SAC/HOU/LAL/NYK/LAL","SF","6-7","1999-2017",13.2,4.5,2.7,1.7,0.5,1,0,0,1,0,4,1,0,0,0,0,16,"St. John's",0,0,"1998-2004","Defensive Wing",7],[158,"Tyson Chandler","Dallas Mavericks","LAC/CHI/NOH/DAL/NYK/PHX/LAL/HOU","C","7-1","2001-2020",8.2,8.9,0.9,0.3,1.2,1,0,0,1,0,3,1,0,0,0,0,2,"High School",0,0,"2004-Present","Rim Protector",7],[159,"Detlef Schrempf","Indiana Pacers","DAL/IND/SEA/POR","SF","6-10","1985-2001",13.9,6.2,3.4,1.0,0.3,0,0,0,3,3,0,0,0,0,1,0,8,"Washington",0,1,"1988-1998","Stretch Big",7],[160,"Antonio McDyess","Denver Nuggets","DEN/PHX/NYK/DET/SAS","PF","6-9","1995-2011",12.0,7.5,1.0,0.6,1.2,0,0,0,1,2,0,0,0,0,0,0,2,"Alabama",0,0,"1998-2004","Athletic Big",7],[161,"Allan Houston","New York Knicks","DET/NYK","SG","6-6","1993-2005",17.3,3.0,2.7,0.7,0.1,0,0,0,2,0,0,0,0,0,0,0,11,"Tennessee",0,0,"1988-1998","Scoring Guard",7],[162,"Marcus Smart","Memphis Grizzlies","BOS/MEM","PG","6-3","2014-present",11.0,3.6,4.8,1.3,0.3,1,0,0,0,1,2,1,0,0,0,0,6,"Oklahoma State",0,0,"2014-Present","Defensive PG",7],[163,"Andrew Bogut","Golden State Warriors","MIL/GSW/DAL/CLE/LAL","C","7-0","2005-2020",9.6,8.7,2.3,0.5,1.6,1,0,0,0,0,1,0,0,0,0,0,1,"Utah",0,1,"2004-Present","Stretch Center",7],[164,"Jerome Kersey","Portland Trail Blazers","POR/GSW/LAL/SEA/SAS/MIL","SF","6-7","1984-2001",10.3,5.5,1.9,1.1,0.6,1,0,0,0,0,0,0,0,0,0,0,46,"Longwood",0,0,"1988-1998","Athletic Wing",7],[165,"Larry Nance","Cleveland Cavaliers","PHX/CLE","PF","6-10","1981-1994",17.1,8.0,2.2,1.0,2.2,0,0,0,3,0,1,0,0,0,0,0,20,"Clemson",0,0,"1979-1988","Athletic Big",7],[166,"Jamal Crawford","Phoenix Suns","CHI/NYK/GSW/ATL/POR/LAC/MIN/PHX/BKN","SG","6-5","2000-2020",14.6,2.2,3.4,0.9,0.1,0,0,0,0,0,0,0,0,0,3,0,8,"Michigan",0,0,"2004-Present","Instant Offense",7],[167,"JJ Redick","Philadelphia 76ers","ORL/MIL/LAC/PHI/NOP/DAL","SG","6-4","2006-2021",12.8,2.0,2.4,0.6,0.1,0,0,0,0,0,0,0,0,0,0,0,11,"Duke",0,0,"2014-Present","Shooter",7],[168,"Mitch Richmond","Sacramento Kings","GSW/SAC/WAS/LAL","SG","6-5","1988-2002",21.0,3.9,3.5,1.2,0.3,0,0,0,6,5,0,0,1,0,0,0,5,"Kansas State",1,0,"1988-1998","Volume Scorer",7],[169,"Dale Davis","Indiana Pacers","IND/POR/GSW/DET","PF","6-11","1991-2007",7.3,7.6,0.6,0.7,1.4,0,0,0,0,0,0,0,0,0,0,0,13,"Clemson",0,0,"1988-1998","Blue-Collar PF",7],[170,"Eddie Jones","Miami Heat","LAL/CHA/MIA/MEM/DAL/MIA","SG","6-6","1994-2008",14.8,3.5,3.0,1.9,0.5,0,0,0,3,0,2,0,0,0,0,0,10,"Temple",0,0,"1988-1998","Two-Way Guard",7],[171,"PJ Tucker","LA Clippers","TOR/PHX/HOU/MIL/PHI/LAC","PF","6-5","2006-present",6.4,5.2,1.2,0.8,0.2,1,0,0,0,0,0,0,0,0,0,0,35,"Texas",0,0,"2014-Present","Defensive Wing",7],[172,"Baron Davis","Golden State Warriors","CHA/NOH/GSW/LAC/CLE/NYK","PG","6-3","1999-2012",16.1,3.7,7.2,1.8,0.4,0,0,0,2,2,0,0,0,0,0,0,3,"UCLA",0,0,"1998-2004","Athletic PG",7],[173,"Mike Bibby","Sacramento Kings","VAN/SAC/ATL/WAS/MIA/NYK","PG","6-1","1998-2012",14.7,2.8,5.5,1.1,0.1,0,0,0,0,0,0,0,0,0,0,0,2,"Arizona",0,0,"1998-2004","Scoring PG",7],[174,"Jamaal Wilkes","Los Angeles Lakers","GSW/LAL/LAC","SF","6-6","1974-1986",17.7,6.2,2.4,0.7,0.5,4,0,0,3,3,0,0,1,0,0,0,11,"UCLA",1,0,"1979-1988","Skilled Scorer",7],[175,"Marcus Morris","Cleveland Cavaliers","HOU/PHX/DET/BOS/NYK/LAC/CLE","PF","6-8","2012-present",12.4,4.4,1.6,0.7,0.2,0,0,0,0,0,0,0,0,0,0,0,14,"Kansas",0,0,"2014-Present","Stretch Big",7],[176,"Michael Redd","Milwaukee Bucks","MIL","SG","6-5","2000-2012",19.0,3.8,2.0,0.9,0.2,0,0,0,1,1,0,0,0,0,0,0,43,"Ohio State",0,0,"2004-Present","Volume Scorer",7],[177,"Joe Johnson","Brooklyn Nets","BOS/PHX/ATL/BKN/MIA/UTA/HOU/DET","SG","6-7","2001-2018",16.0,4.0,3.9,0.8,0.2,0,0,0,7,1,0,0,0,0,0,0,10,"Arkansas",0,0,"2004-Present","Scoring Wing",7],[178,"Rasheed Wallace","Detroit Pistons","WAS/POR/ATL/DET/BOS","PF","6-11","1995-2013",14.4,6.7,1.8,0.8,1.3,1,0,0,4,4,0,0,0,0,0,0,4,"North Carolina",0,0,"1998-2004","Stretch Big",7],[179,"Dell Curry","Charlotte Hornets","UTA/CLE/CHA/MIL/TOR","SG","6-5","1986-2002",11.7,2.4,1.8,0.9,0.1,0,0,0,0,0,0,0,0,0,1,0,15,"Virginia Tech",0,0,"1988-1998","Instant Offense",7],[180,"Gus Williams","Seattle SuperSonics","GSW/SEA/WAS/ATL","PG","6-2","1975-1987",17.1,2.9,5.6,2.1,0.4,1,0,0,2,0,0,0,0,0,0,0,42,"USC",0,0,"1979-1988","Scoring PG",7],[181,"Spencer Haywood","Seattle SuperSonics","SEA/NYK/NOP/LAL/WAS","PF","6-8","1970-1983",19.2,9.3,1.8,0.8,0.7,0,0,0,4,4,1,0,1,0,0,0,0,"Detroit",1,0,"Pre-1979","Athletic Wing",7],[182,"Nikola Mirotic","Chicago Bulls","CHI/NOP/MIL","PF","6-10","2014-2019",12.8,5.8,1.2,0.6,0.6,0,0,0,0,0,0,0,0,0,0,0,23,"International",0,1,"2014-Present","Stretch Big",7],[183,"Lou Williams","LA Clippers","PHI/ATL/TOR/LAL/HOU/LAC","SG","6-1","2005-2023",13.9,2.2,3.4,0.8,0.2,0,0,0,0,0,0,0,0,0,3,0,45,"High School",0,0,"2014-Present","Instant Offense",7],[184,"Danny Green","Philadelphia 76ers","CLE/SAS/TOR/LAL/PHI/CLE","SG","6-6","2009-2023",8.7,3.4,1.5,0.9,0.4,3,0,0,0,0,0,0,0,0,0,0,46,"North Carolina",0,0,"2014-Present","Shooter",7],[185,"Khris Middleton","Milwaukee Bucks","DET/MIL","SF","6-7","2012-present",17.5,4.8,3.9,1.0,0.2,1,0,0,3,3,0,0,0,0,0,0,39,"Texas A&M",0,0,"2014-Present","Scoring Wing",7],[186,"Andrew Wiggins","Golden State Warriors","MIN/GSW","SF","6-7","2014-present",17.1,4.5,2.2,1.0,0.6,1,0,0,1,1,0,0,0,0,0,0,1,"Kansas",0,0,"2014-Present","Athletic Wing",7],[187,"Jeff Hornacek","Utah Jazz","PHX/PHI/UTA","SG","6-4","1986-2000",14.5,2.8,4.1,1.4,0.1,0,0,0,1,0,0,0,0,0,0,0,46,"Iowa State",0,0,"1988-1998","Shooter",7],[188,"Clifford Robinson","Portland Trail Blazers","POR/PHX/DET/GSW/NJN","SF","6-10","1989-2007",14.6,4.6,2.0,1.1,0.9,0,0,0,1,0,0,0,0,0,1,0,36,"Connecticut",0,0,"1988-1998","Versatile Forward",7],[189,"Luol Deng","Chicago Bulls","CHI/CLE/MIA/LAL/MIN","SF","6-9","2004-2019",14.8,6.1,2.3,0.9,0.3,0,0,0,2,0,0,0,0,0,0,0,7,"Duke",0,1,"2014-Present","Versatile Forward",7],[190,"Cedric Maxwell","Boston Celtics","BOS/LAC/HOU","SF","6-8","1977-1988",12.5,6.3,2.8,0.8,0.6,2,1,0,0,0,0,0,0,0,0,0,12,"UNCC",0,0,"1979-1988","Clutch Scorer",7],[191,"Andre Drummond","Philadelphia 76ers","DET/CLE/LAL/PHI/CHI/BUL","C","6-10","2012-present",13.2,12.2,1.4,1.2,1.4,0,0,0,2,0,0,0,0,0,0,0,9,"Connecticut",0,0,"2014-Present","Rebounder",7],[192,"Marc Gasol","Memphis Grizzlies","MEM/TOR/LAL","C","6-11","2008-2021",14.0,7.7,3.4,0.7,1.4,1,0,0,3,3,2,1,0,0,0,0,48,"International",0,1,"2014-Present","Playmaking Center",7],[193,"Kevin Love","Cleveland Cavaliers","MIN/CLE/MIA","PF","6-8","2008-2023",17.0,10.0,2.4,0.7,0.4,1,0,0,5,2,0,0,0,0,0,0,5,"UCLA",0,0,"2014-Present","Stretch Big",7],[194,"Shawn Marion","Dallas Mavericks","PHX/MIA/TOR/DAL/CLE","SF","6-7","1999-2015",15.2,8.7,1.9,1.5,1.3,1,0,0,4,0,0,0,0,0,0,0,9,"UNLV",0,0,"2004-Present","Versatile Defender",7],[195,"Boban Marjanovic","Houston Rockets","SAS/DET/LAC/DAL/HOU","C","7-4","2015-2023",6.9,4.4,0.5,0.1,0.6,0,0,0,0,0,0,0,0,0,0,0,0,"International",0,1,"2014-Present","Tall Center",7],[196,"Jamal Mashburn","Miami Heat","DAL/MIA/CHA/PHI","SF","6-8","1993-2004",19.1,5.4,4.0,1.2,0.5,0,0,0,0,0,0,0,0,0,0,0,4,"Kentucky",0,0,"1988-1998","Versatile Forward",7],[197,"DeAndre Jordan","LA Clippers","LAC/DAL/BKN/LAL/DEN/PHI","C","6-11","2008-2023",9.4,9.6,0.6,0.4,1.3,0,0,0,1,0,3,0,0,0,0,0,35,"Texas A&M",0,0,"2014-Present","Rim Protector",7],[198,"Dolph Schayes","Syracuse Nationals","SYR/PHI","PF","6-8","1948-1964",18.5,12.1,3.1,0,0,1,0,0,12,12,0,0,1,0,0,0,0,"NYU",1,0,"Pre-1979","Pioneer Scorer",7],[199,"Bobby Wanzer","Rochester Royals","ROC","SG","6-0","1948-1957",12.2,3.4,2.6,0,0,1,0,0,5,5,0,0,0,0,0,0,0,"Seton Hall",1,0,"Pre-1979","Pioneer Scorer",7],[200,"Bailey Howell","Boston Celtics","DET/BAL/BOS/PHI","PF","6-7","1959-1971",18.7,9.9,2.0,0,0,2,0,0,6,1,0,0,0,0,0,0,0,"Mississippi State",1,0,"Pre-1979","Power Forward",7],[201,"Lenny Wilkens","Atlanta Hawks","STL/SEA/CLE/POR","PG","6-1","1960-1975",16.5,4.7,6.7,0,0,1,0,0,9,1,0,0,0,0,0,0,6,"Providence",1,0,"Pre-1979","Scoring PG",7],[202,"Paul Arizin","Philadelphia Warriors","PHW","SF","6-4","1950-1962",22.8,8.6,2.3,0,0,1,0,0,10,3,0,0,0,0,0,2,0,"Villanova",1,0,"Pre-1979","Athletic Wing",7],[203,"Earl Monroe","New York Knicks","BAL/NYK","SG","6-3","1967-1980",18.8,3.0,3.9,0,0,1,0,0,4,1,0,0,1,0,0,0,2,"Winston-Salem State",1,0,"Pre-1979","Creative Scorer",7],[204,"Billy Cunningham","Philadelphia 76ers","PHI","SF","6-6","1965-1976",21.2,10.4,4.3,0,0,1,0,0,4,4,0,0,0,0,0,0,0,"North Carolina",1,0,"Pre-1979","Athletic Wing",7],[205,"Connie Hawkins","Phoenix Suns","PHX/LAL","SF","6-8","1969-1976",16.5,8.0,4.1,0,0,0,0,0,4,1,0,0,0,0,0,0,0,"Iowa",1,0,"Pre-1979","Athletic Scorer",7],[206,"Chet Walker","Chicago Bulls","SYR/PHI/CHI","SF","6-6","1962-1975",18.2,7.1,2.1,0,0,1,0,0,7,5,0,0,0,0,0,0,0,"Bradley",1,0,"Pre-1979","Scorer",7],[207,"Dave Bing","Detroit Pistons","DET/WAS/BOS","PG","6-3","1966-1978",20.3,3.8,6.0,0,0,0,0,0,7,4,0,0,1,0,0,1,2,"Syracuse",1,0,"Pre-1979","Scoring PG",7],[208,"Tiny Archibald","Boston Celtics","CIN/KCO/BOS/MIL","PG","6-1","1970-1984",18.8,2.3,7.4,1.1,0.1,1,0,0,6,5,0,0,0,0,0,1,19,"UTEP",1,0,"Pre-1979","Scoring PG",7],[209,"Chris Mullin","Golden State Warriors","GSW/IND","SF","6-7","1985-2001",18.2,4.1,3.5,1.6,0.4,0,0,0,5,4,0,0,0,0,0,0,7,"St. John's",1,0,"1988-1998","Shooter",7],[210,"Tom Heinsohn","Boston Celtics","BOS","PF","6-7","1956-1965",18.6,8.8,2.0,0,0,8,0,0,6,4,0,0,1,0,0,0,0,"Holy Cross",1,0,"Pre-1979","Scorer",7],[211,"Klay Thompson","Golden State Warriors","GSW/DAL","SG","6-6","2011-present",19.3,3.5,2.3,0.9,0.5,4,0,0,5,2,1,0,0,0,0,0,11,"Washington State",0,0,"2014-Present","Shooter",7],[212,"Fred VanVleet","Houston Rockets","TOR/HOU","PG","6-1","2016-present",15.3,3.5,6.2,1.5,0.3,1,0,0,1,0,0,0,0,0,0,0,0,"Wichita State",0,0,"2014-Present","Defensive PG",7],[213,"Jamal Murray","Denver Nuggets","DEN","PG","6-4","2016-present",18.5,3.8,4.9,0.9,0.3,1,0,0,1,0,0,0,0,0,0,0,7,"Kentucky",0,0,"2014-Present","Clutch Scorer",7],[214,"Mitchell Robinson","New York Knicks","NYK","C","7-0","2018-present",7.5,6.3,0.4,0.3,1.9,0,0,0,0,0,1,0,0,0,0,0,36,"High School",0,0,"2014-Present","Rim Protector",7],[215,"Scottie Barnes","Toronto Raptors","TOR","SF","6-7","2021-present",17.4,7.5,4.6,1.1,0.9,0,0,0,1,1,0,0,1,0,0,0,4,"Florida State",0,0,"2014-Present","Versatile Forward",7],[216,"Evan Mobley","Cleveland Cavaliers","CLE","PF","6-11","2021-present",15.7,8.6,2.8,0.7,1.4,0,0,0,1,1,3,0,0,0,0,0,3,"USC",0,0,"2014-Present","Versatile Big",7],[217,"Franz Wagner","Orlando Magic","ORL","SF","6-10","2021-present",20.6,5.6,5.6,1.1,0.4,0,0,0,1,1,0,0,0,0,0,0,8,"Michigan",0,1,"2014-Present","Versatile Forward",7],[218,"Paolo Banchero","Orlando Magic","ORL","PF","6-10","2022-present",22.6,6.9,5.0,0.6,0.5,0,0,0,1,1,0,0,1,0,0,0,1,"Duke",0,0,"2014-Present","Scoring Big",7],[219,"Tyrese Maxey","Philadelphia 76ers","PHI","PG","6-2","2020-present",20.3,3.4,4.5,0.8,0.2,0,0,0,1,1,0,0,0,1,0,0,21,"Kentucky",0,0,"2014-Present","Scoring PG",7],[220,"Bobby Portis","Milwaukee Bucks","CHI/WAS/NYK/MIL","PF","6-10","2015-present",11.6,6.7,1.1,0.7,0.4,1,0,0,0,0,0,0,0,0,0,0,22,"Arkansas",0,0,"2014-Present","Stretch Big",7],[221,"Kevin Huerter","Sacramento Kings","ATL/SAC","SG","6-7","2018-present",12.8,3.3,2.9,0.8,0.2,0,0,0,0,0,0,0,0,0,0,0,19,"Maryland",0,0,"2014-Present","Shooter",7],[222,"Robert Williams","Boston Celtics","BOS","C","6-9","2018-present",7.5,6.6,1.1,0.6,2.0,0,0,0,0,0,2,0,0,0,0,0,27,"Texas A&M",0,0,"2014-Present","Rim Protector",7],[223,"Mikal Bridges","New York Knicks","PHX/BKN/NYK","SF","6-6","2018-present",14.3,3.7,2.9,1.1,0.5,0,0,0,0,0,1,0,0,0,0,0,10,"Villanova",0,0,"2014-Present","Two-Way Wing",7],[224,"Herbert Jones","New Orleans Pelicans","NOP","SF","6-7","2021-present",10.1,3.5,2.0,1.5,0.8,0,0,0,0,0,2,0,0,0,0,0,35,"Alabama",0,0,"2014-Present","Defensive Wing",7],[225,"Bol Bol","Phoenix Suns","DEN/ORL/PHX","C","7-2","2019-present",9.0,4.8,1.0,0.3,1.2,0,0,0,0,0,0,0,0,0,0,0,44,"Oregon",0,0,"2014-Present","Tall Center",7],[226,"Alex Caruso","Oklahoma City Thunder","LAL/CHI/OKC","SG","6-5","2017-present",6.7,2.8,2.8,1.4,0.4,1,0,0,0,0,3,0,0,0,0,0,0,"Texas A&M",0,0,"2014-Present","Defensive Guard",7],[227,"Derrick White","Boston Celtics","SAS/BOS","SG","6-4","2017-present",12.8,3.3,3.6,0.8,0.8,1,0,0,0,0,3,0,0,0,0,0,29,"Colorado",0,0,"2014-Present","Two-Way Guard",7],[228,"Dennis Schroder","Golden State Warriors","ATL/OKC/LAL/BOS/TOR/BKN/GSW","PG","6-1","2013-present",14.2,2.9,4.8,0.9,0.1,0,0,0,0,0,0,0,0,0,0,0,17,"International",0,1,"2014-Present","Scoring PG",7],[229,"Patty Mills","Retired","POR/SAS/BKN/TOR","PG","5-11","2012-2024",8.6,1.4,2.4,0.6,0.1,1,0,0,0,0,0,0,0,0,0,0,55,"International",0,1,"2014-Present","Shooter",7],[230,"OG Anunoby","New York Knicks","TOR/NYK","SF","6-7","2017-present",12.9,4.9,1.6,1.5,0.6,0,0,0,0,0,3,0,0,0,0,0,23,"Indiana",0,1,"2014-Present","Defensive Wing",7],[231,"Ivica Zubac","LA Clippers","LAL/LAC","C","7-0","2016-present",11.1,8.7,1.5,0.3,1.0,0,0,0,0,0,0,0,0,0,0,0,32,"International",0,1,"2014-Present","Traditional Center",7],[232,"Serge Ibaka","Retired","OKC/ORL/TOR/LAC/MIL/IND","C","6-10","2009-2024",11.5,6.8,0.9,0.3,1.8,1,0,0,0,0,0,0,0,0,0,0,24,"International",0,1,"2014-Present","Stretch Big",7],[233,"Jonas Valanciunas","Washington Wizards","TOR/MEM/NOP/WAS","C","6-11","2012-present",13.3,9.1,1.3,0.4,1.1,0,0,0,0,0,0,0,0,0,0,0,5,"International",0,1,"2014-Present","Traditional Center",7],[234,"Domantas Sabonis","Sacramento Kings","OKC/IND/SAC","C","6-10","2016-present",17.3,11.2,4.0,0.8,0.5,0,0,0,3,2,0,0,0,0,0,0,11,"Gonzaga",0,0,"2014-Present","Playmaking Center",7],[235,"Dejounte Murray","New Orleans Pelicans","SAS/ATL/NOP","PG","6-4","2016-present",16.5,5.5,5.6,1.5,0.4,0,0,0,1,1,1,0,0,0,0,0,29,"Washington",0,0,"2014-Present","Two-Way Guard",7],[236,"Rui Hachimura","Los Angeles Lakers","WAS/LAL","PF","6-8","2019-present",12.8,4.6,1.3,0.4,0.4,0,0,0,0,0,0,0,0,0,0,0,9,"Gonzaga",0,1,"2014-Present","Versatile Forward",7],[237,"Clint Capela","Atlanta Hawks","HOU/ATL","C","6-10","2014-present",12.1,10.5,1.1,0.4,1.4,0,0,0,0,0,0,0,0,0,0,0,25,"International",0,1,"2014-Present","Rim Protector",7],[238,"Josh Hart","New York Knicks","LAL/NOP/POR/NYK","SG","6-4","2017-present",10.2,6.3,3.2,0.7,0.3,0,0,0,0,0,0,0,0,0,0,0,30,"Villanova",0,0,"2014-Present","Versatile Guard",7],[239,"Bogdan Bogdanovic","Atlanta Hawks","SAC/MIL/ATL","SG","6-6","2017-present",13.9,3.4,3.3,0.9,0.2,0,0,0,0,0,0,0,0,0,0,0,27,"International",0,1,"2014-Present","Scoring Guard",7],[240,"Norman Powell","LA Clippers","TOR/POR/LAC","SG","6-3","2015-present",14.5,3.0,1.9,0.8,0.2,1,0,0,0,0,0,0,0,0,0,0,46,"UCLA",0,0,"2014-Present","Scoring Guard",7],[241,"Myles Turner","Indiana Pacers","IND","C","6-11","2015-present",12.3,6.5,1.2,0.4,2.3,0,0,0,0,0,2,0,0,0,0,0,11,"Texas",0,0,"2014-Present","Stretch Center",7],[242,"Mike Conley","Minnesota Timberwolves","MEM/UTA/MIN","PG","6-1","2007-present",14.3,2.8,5.5,1.3,0.3,0,0,0,1,0,0,0,0,0,0,0,4,"Ohio State",0,0,"2014-Present","Tough PG",7],[243,"Jarrett Allen","Cleveland Cavaliers","BKN/CLE","C","6-9","2017-present",12.3,9.2,1.2,0.4,1.3,0,0,0,1,0,0,0,0,0,0,0,22,"Texas",0,0,"2014-Present","Rim Protector",7],[244,"Victor Oladipo","Retired","ORL/OKC/IND/HOU/MIA","SG","6-4","2013-2024",15.4,4.2,3.9,1.5,0.5,0,0,0,2,0,1,0,0,1,0,0,2,"Indiana",0,0,"2014-Present","Two-Way Guard",7],[245,"Luguentz Dort","Oklahoma City Thunder","OKC","SG","6-3","2019-present",13.2,3.6,1.8,1.1,0.3,0,0,0,0,0,0,0,0,0,0,0,0,"Arizona State",0,0,"2014-Present","Defensive Guard",7],[246,"Mike Conley","Minnesota Timberwolves","MEM/UTA/MIN","PG","6-1","2007-present",14.3,2.8,5.5,1.3,0.3,0,0,0,1,0,0,0,0,0,0,0,4,"Ohio State",0,0,"2014-Present","Tough PG",7],[247,"Jamal Murray","Denver Nuggets","DEN","PG","6-4","2016-present",18.5,3.8,4.9,0.9,0.3,1,0,0,1,0,0,0,0,0,0,0,7,"Kentucky",0,0,"2014-Present","Clutch Scorer",7],[248,"Mitchell Robinson","New York Knicks","NYK","C","7-0","2018-present",7.5,6.3,0.4,0.3,1.9,0,0,0,0,0,1,0,0,0,0,0,36,"High School",0,0,"2014-Present","Rim Protector",7],[249,"Fred VanVleet","Houston Rockets","TOR/HOU","PG","6-1","2016-present",15.3,3.5,6.2,1.5,0.3,1,0,0,1,0,0,0,0,0,0,0,0,"Wichita State",0,0,"2014-Present","Defensive PG",7],[250,"Scottie Barnes","Toronto Raptors","TOR","SF","6-7","2021-present",17.4,7.5,4.6,1.1,0.9,0,0,0,1,1,0,0,1,0,0,0,4,"Florida State",0,0,"2014-Present","Versatile Forward",7]];

const PLAYERS_RAW = D.map(d => ({
  rk:d[0],n:d[1],tm:d[2],at:d[3],pos:d[4],ht:d[5],yr:d[6],
  ppg:d[7],rpg:d[8],apg:d[9],spg:d[10],bpg:d[11],
  rng:d[12],fmvp:d[13],mvp:d[14],asg:d[15],anba:d[16],adef:d[17],
  dpoy:d[18],roy:d[19],mip:d[20],smoy:d[21],st:d[22],dp:d[23],
  col:d[24],hof:d[25],intl:d[26],era:d[27],arch:d[28],tier:d[29]
}));
// Deduplicate by name (keep first occurrence / lowest rank)
const seen = new Set();
const PLAYERS = PLAYERS_RAW.filter(p => { if (seen.has(p.n)) return false; seen.add(p.n); return true; });

// ── Stat tracking history ──
function needsAsterisk(player, statKey) {
  if (!player.yr) return false;
  const startYear = parseInt(player.yr.split("-")[0]);
  if (statKey === "spg" || statKey === "bpg") return startYear < 1973;
  if (statKey === "3pt") return startYear < 1979;
  return false;
}
function getAsteriskNote(statKey) {
  if (statKey === "spg") return "Steals not recorded until 1973-74";
  if (statKey === "bpg") return "Blocks not recorded until 1973-74";
  if (statKey === "3pt") return "3-point line introduced 1979-80";
  return "";
}

// ── Team abbreviation extraction ──
function getTeamAbbr(teamName) {
  const m = {"Atlanta Hawks":"ATL","Boston Celtics":"BOS","Brooklyn Nets":"BKN","Charlotte Hornets":"CHA","Chicago Bulls":"CHI","Cleveland Cavaliers":"CLE","Dallas Mavericks":"DAL","Denver Nuggets":"DEN","Detroit Pistons":"DET","Golden State Warriors":"GSW","Houston Rockets":"HOU","Indiana Pacers":"IND","LA Clippers":"LAC","Los Angeles Lakers":"LAL","Memphis Grizzlies":"MEM","Miami Heat":"MIA","Milwaukee Bucks":"MIL","Minnesota Timberwolves":"MIN","New Orleans Pelicans":"NOP","New York Knicks":"NYK","Oklahoma City Thunder":"OKC","Orlando Magic":"ORL","Philadelphia 76ers":"PHI","Phoenix Suns":"PHX","Portland Trail Blazers":"POR","Sacramento Kings":"SAC","San Antonio Spurs":"SAS","Seattle SuperSonics":"SEA","Toronto Raptors":"TOR","Utah Jazz":"UTA","Washington Wizards":"WAS","San Diego Clippers":"SD","Rochester Royals":"ROC","Syracuse Nationals":"SYR","Philadelphia Warriors":"PHW","Retired":"RET"};
  return m[teamName] || teamName?.substring(0,3)?.toUpperCase() || "???";
}

const TC = {"ATL":["#E03A3E","#C1D32F"],"BOS":["#007A33","#BA9653"],"BKN":["#000000","#FFFFFF"],"CHA":["#1D1160","#00788C"],"CHI":["#CE1141","#000000"],"CLE":["#860038","#FDBB30"],"DAL":["#00538C","#002B5E"],"DEN":["#0E2240","#FEC524"],"DET":["#C8102E","#1D42BA"],"GSW":["#1D428A","#FFC72C"],"HOU":["#CE1141","#000000"],"IND":["#002D62","#FDBB30"],"LAC":["#C8102E","#1D428A"],"LAL":["#552583","#FDB927"],"MEM":["#5D76A9","#12173F"],"MIA":["#98002E","#F9A01B"],"MIL":["#00471B","#EEE1C6"],"MIN":["#0C2340","#236192"],"NOP":["#0C2340","#C8102E"],"NYK":["#006BB6","#F58426"],"OKC":["#007AC1","#EF6100"],"ORL":["#0077C0","#C4CED4"],"PHI":["#006BB6","#ED174C"],"PHX":["#1D1160","#E56020"],"POR":["#E03A3E","#000000"],"SAC":["#5A2D81","#63727A"],"SAS":["#C4CED4","#000000"],"SEA":["#00653A","#FFC200"],"TOR":["#CE1141","#000000"],"UTA":["#002B5C","#00471B"],"WAS":["#002B5C","#E31837"]};

const TIER_LABELS = {1:"GOAT Tier",2:"Inner Circle",3:"All-Time Elite",4:"All-Time Great",5:"All-Time Notable",6:"All-Star Caliber",7:"Impact Player"};
const TIER_COLORS = {1:"#FFD700",2:"#E8E8E8",3:"#CD7F32",4:"#60A5FA",5:"#34D399",6:"#A78BFA",7:"#9CA3AF"};

const STORIES = {
  "Michael Jordan":"Won 6 Finals MVPs in 6 Finals appearances — never needed a Game 7. The Flu Game (1997), The Shot (1989), The Shrug (1992). His competitiveness was so legendary that teammates feared practice more than games.",
  "LeBron James":"All-time leading scorer with 40,000+ career points. His 2016 comeback from 3-1 against the 73-win Warriors — The Block and The Shot — is arguably the greatest Finals performance ever.",
  "Kareem Abdul-Jabbar":"His skyhook was literally unblockable. 6 MVPs (still the most ever). Held the all-time scoring record for nearly 40 years. Productive at age 41.",
  "Magic Johnson":"A 6'9\" point guard who played center in the 1980 Finals as a rookie — filling in for the injured Kareem — and won Finals MVP with 42 pts, 15 reb, 7 ast.",
  "Bill Russell":"11 championships in 13 seasons — a record that will never be broken. First Black head coach in NBA history. The Finals MVP trophy is named after him.",
  "Wilt Chamberlain":"100 points in a single game. Averaged 50.4 PPG for a season. Played 48.5 MPG over an entire season. Never fouled out of a game.",
  "Larry Bird":"Won 3 consecutive MVPs (1984-86). Walked into the 1988 3-Point Contest and asked 'Who's coming in second?' Then won.",
  "Tim Duncan":"15 All-NBA AND 15 All-Defensive selections — the ONLY player to achieve both. Won titles across three decades.",
  "Shaquille O'Neal":"The most physically dominant player ever. The 2001 Lakers went 15-1 in the playoffs. Teams literally changed strategy ('Hack-a-Shaq') to try to stop him.",
  "Kobe Bryant":"81 points vs the Raptors (2006). 12 All-Defensive selections (most for a guard). His final game — 60 points at age 37 — was pure Hollywood.",
  "Hakeem Olajuwon":"Only player to win MVP, DPOY, and Finals MVP in the same season (1994). All-time blocks leader. Didn't play basketball until age 15.",
  "Stephen Curry":"Broke basketball. First unanimous MVP. All-time 3-point leader by a massive margin. Was rejected by every Power 5 college.",
  "Nikola Jokic":"Drafted 41st overall — during a Taco Bell commercial. Won 3 MVPs in 4 years. A center who passes like Magic Johnson.",
  "Giannis Antetokounmpo":"From selling trinkets on the streets of Athens to back-to-back MVP. 50/14/5 in the 2021 Finals closeout Game 6.",
  "Kevin Durant":"A 6'10\" player with a guard's handle and a shooter's touch. The most unguardable scorer since Jordan.",
  "Allen Iverson":"The smallest scoring champion ever at 6'0\". Crossed over Michael Jordan as a rookie. Changed NBA culture forever.",
  "Dennis Rodman":"Led the league in rebounds 7 straight years at 6'7\". Studied the spin of every shooter's ball. Once grabbed 34 rebounds in a single game.",
  "Ben Wallace":"Went UNDRAFTED from Division II. Won 4 DPOY awards. Led the 2004 Pistons to upset the Shaq-Kobe Lakers.",
  "Dirk Nowitzki":"His 2011 run — beating the Heatles — is considered the greatest individual playoff performance in modern NBA history.",
  "John Stockton":"Career assists record: 15,806. The #2 (Jason Kidd at 12,091) is 3,715 behind — that gap alone would be a top-10 mark.",
  "Muggsy Bogues":"At 5'3\", the shortest player in NBA history. Blocked a Patrick Ewing shot. Averaged 7.6 APG — at five-foot-three.",
  "Spud Webb":"Won the 1986 Slam Dunk Contest at 5'6\", defeating teammate Dominique Wilkins. Had a 46-inch vertical leap.",
  "Manute Bol":"At 7'7\", one of the tallest players ever — but could shoot 3s. Once hit 6 threes in a single half. Donated most of his NBA earnings to Sudanese refugee relief.",
  "Victor Wembanyama":"The most hyped prospect since LeBron. 7'4\" with an 8'0\" wingspan, guard skills, and 3.6 BPG. DPOY and ROY in his first season.",
  "Pete Maravich":"Averaged 44.2 PPG in college — WITHOUT a 3-point line. Ball-handling was 50 years ahead of its time.",
  "Oscar Robertson":"Averaged a triple-double for an entire season (30.8/12.5/11.4 in 1961-62). Also won the antitrust case that created modern free agency.",
  "Scottie Pippen":"Walk-on equipment manager at NAIA Central Arkansas. Grew from 6'1\" to 6'8\" in college. Became the greatest sidekick ever — 6 rings.",
};

const ERAS = [
  { id:"Pre-1979", label:"Pre-1979", sub:"The Pioneers", desc:"Before the 3-point line. Centers dominated. Bill Russell's Celtics won 11 of 13 titles. Wilt averaged 50 in a season. The league was still finding its identity, with shorter careers, fewer teams, and no steal/block tracking until 1973-74.", color:"#8B7355" },
  { id:"1979-1988", label:"1979–1988", sub:"Magic & Bird Era", desc:"The rivalry that saved the NBA. Magic vs. Bird brought national TV deals and cultural relevance. The 3-point line arrived. Fast breaks, showtime, and fundamental basketball coexisted beautifully.", color:"#C0A040" },
  { id:"1988-1998", label:"1988–1998", sub:"Jordan's Reign", desc:"Michael Jordan dominated a decade of physical, defensive basketball. The Bad Boy Pistons, Dream Team, and Hakeem's back-to-back titles during MJ's retirement. Peak athleticism and intensity.", color:"#CE1141" },
  { id:"1998-2004", label:"1998–2004", sub:"Post-Jordan Transition", desc:"Iso-heavy, low-scoring basketball. Rule changes favored defense. Shaq/Kobe, Duncan's Spurs, AI dragging Philly to the Finals. Prep-to-pro began with KG and Kobe.", color:"#1D428A" },
  { id:"2004-Present", label:"2004–Present", sub:"The Analytics Revolution", desc:"3-point revolution. Pace-and-space. LeBron's dominance. Curry breaking basketball. International stars dominating MVP voting. The game has never been more skilled or global.", color:"#006BB6" },
];

// ── Utility: shuffle array ──
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ══════════════════════════════════════════════
//  TRIVIA QUESTION GENERATORS
// ══════════════════════════════════════════════

function generateQuestion(usedIds = new Set()) {
  const templates = [
    genStatQ, genRingsQ, genEraQ, genTeamQ, genHeightQ, genAwardsQ,
    genDraftQ, genCollegeQ, genArchetypeQ, genPositionQ, genTierQ,
    genStoryQ, genCompareQ, genNicknameQ
  ];
  const fn = templates[Math.floor(Math.random() * templates.length)];
  return fn(usedIds);
}

function pickRandom(arr, n = 1) {
  const s = shuffle(arr);
  return n === 1 ? s[0] : s.slice(0, n);
}

function genStatQ() {
  const stats = [
    { key: "ppg", label: "career PPG" },
    { key: "rpg", label: "career RPG" },
    { key: "apg", label: "career APG" },
    { key: "rng", label: "championship rings" },
    { key: "asg", label: "All-Star selections" },
  ];
  const stat = pickRandom(stats);
  const pool = PLAYERS.filter(p => p[stat.key] > 0);
  const correct = pickRandom(pool);
  const wrongs = shuffle(pool.filter(p => p.rk !== correct.rk)).slice(0, 3);
  const options = shuffle([
    { text: correct.n, correct: true },
    ...wrongs.map(w => ({ text: w.n, correct: false }))
  ]);
  return {
    q: `Which player has the highest ${stat.label} among these four?`,
    options,
    fact: `${correct.n} averaged ${correct[stat.key]} ${stat.label}.`,
    player: correct
  };
}

function genRingsQ() {
  const withRings = PLAYERS.filter(p => p.rng > 0);
  const correct = pickRandom(withRings);
  const wrongNums = shuffle([0,1,2,3,4,5,6,7,8,10,11].filter(n => n !== correct.rng)).slice(0,3);
  const options = shuffle([
    { text: `${correct.rng}`, correct: true },
    ...wrongNums.map(n => ({ text: `${n}`, correct: false }))
  ]);
  return {
    q: `How many championship rings does ${correct.n} have?`,
    options,
    fact: `${correct.n} won ${correct.rng} NBA championship${correct.rng !== 1 ? 's' : ''}.`,
    player: correct
  };
}

function genEraQ() {
  const p = pickRandom(PLAYERS);
  const eras = shuffle(ERAS.map(e => e.id));
  const correctEra = p.era;
  const wrongEras = eras.filter(e => e !== correctEra).slice(0, 3);
  const options = shuffle([
    { text: correctEra, correct: true },
    ...wrongEras.map(e => ({ text: e, correct: false }))
  ]);
  return {
    q: `Which era is ${p.n} primarily associated with?`,
    options,
    fact: `${p.n} played during the ${correctEra} era.`,
    player: p
  };
}

function genTeamQ() {
  const p = pickRandom(PLAYERS);
  const allTeams = [...new Set(PLAYERS.map(p => p.tm))];
  const wrongTeams = shuffle(allTeams.filter(t => t !== p.tm)).slice(0, 3);
  const options = shuffle([
    { text: p.tm, correct: true },
    ...wrongTeams.map(t => ({ text: t, correct: false }))
  ]);
  return {
    q: `Which team is ${p.n} most associated with?`,
    options,
    fact: `${p.n} is most associated with the ${p.tm}.`,
    player: p
  };
}

function genHeightQ() {
  const p = pickRandom(PLAYERS);
  const heights = ["5-3","5-6","6-0","6-2","6-4","6-6","6-7","6-8","6-9","6-10","6-11","7-0","7-1","7-2","7-4","7-6","7-7"];
  const wrongH = shuffle(heights.filter(h => h !== p.ht)).slice(0, 3);
  const options = shuffle([
    { text: p.ht, correct: true },
    ...wrongH.map(h => ({ text: h, correct: false }))
  ]);
  return {
    q: `How tall is ${p.n}?`,
    options,
    fact: `${p.n} stands ${p.ht}.`,
    player: p
  };
}

function genAwardsQ() {
  const awards = [
    { key:"mvp", label:"MVP awards", filter: p => p.mvp > 0 },
    { key:"dpoy", label:"DPOY awards", filter: p => p.dpoy > 0 },
    { key:"fmvp", label:"Finals MVP awards", filter: p => p.fmvp > 0 },
  ];
  const award = pickRandom(awards);
  const pool = PLAYERS.filter(award.filter);
  if (pool.length < 4) return genStatQ();
  const correct = pickRandom(pool);
  const wrongNums = shuffle([0,1,2,3,4,5,6].filter(n => n !== correct[award.key])).slice(0,3);
  const options = shuffle([
    { text: `${correct[award.key]}`, correct: true },
    ...wrongNums.map(n => ({ text: `${n}`, correct: false }))
  ]);
  return {
    q: `How many ${award.label} has ${correct.n} won?`,
    options,
    fact: `${correct.n} has won ${correct[award.key]} ${award.label}.`,
    player: correct
  };
}

function genDraftQ() {
  const interesting = PLAYERS.filter(p => p.dp > 0 && (p.dp <= 5 || p.dp >= 25));
  const p = pickRandom(interesting);
  const wrongPicks = shuffle([1,2,3,5,7,9,11,13,15,17,24,27,30,35,41,57,60].filter(n => n !== p.dp)).slice(0,3);
  const options = shuffle([
    { text: `#${p.dp}`, correct: true },
    ...wrongPicks.map(n => ({ text: `#${n}`, correct: false }))
  ]);
  return {
    q: `Where was ${p.n} drafted?`,
    options,
    fact: `${p.n} was selected #${p.dp} overall${p.dp > 20 ? ' — a steal!' : ''}.`,
    player: p
  };
}

function genCollegeQ() {
  const withCollege = PLAYERS.filter(p => p.col !== "High School" && p.col !== "International" && p.col);
  const p = pickRandom(withCollege);
  const allColleges = [...new Set(withCollege.map(p => p.col))];
  const wrongs = shuffle(allColleges.filter(c => c !== p.col)).slice(0, 3);
  const options = shuffle([
    { text: p.col, correct: true },
    ...wrongs.map(c => ({ text: c, correct: false }))
  ]);
  return {
    q: `Where did ${p.n} play college basketball?`,
    options,
    fact: `${p.n} played at ${p.col}.`,
    player: p
  };
}

function genArchetypeQ() {
  const p = pickRandom(PLAYERS);
  const allArchs = [...new Set(PLAYERS.map(p => p.arch))];
  const wrongs = shuffle(allArchs.filter(a => a !== p.arch)).slice(0, 3);
  const options = shuffle([
    { text: p.arch, correct: true },
    ...wrongs.map(a => ({ text: a, correct: false }))
  ]);
  return {
    q: `What player archetype best describes ${p.n}?`,
    options,
    fact: `${p.n} is classified as a "${p.arch}."`,
    player: p
  };
}

function genPositionQ() {
  const p = pickRandom(PLAYERS);
  const positions = ["PG","SG","SF","PF","C"];
  const wrongs = shuffle(positions.filter(pos => pos !== p.pos)).slice(0, 3);
  const options = shuffle([
    { text: p.pos, correct: true },
    ...wrongs.map(pos => ({ text: pos, correct: false }))
  ]);
  return {
    q: `What position does ${p.n} play?`,
    options,
    fact: `${p.n} plays ${p.pos}.`,
    player: p
  };
}

function genTierQ() {
  const p = pickRandom(PLAYERS.filter(p => p.tier <= 5));
  const wrongTiers = shuffle([1,2,3,4,5,6,7].filter(t => t !== p.tier)).slice(0,3);
  const options = shuffle([
    { text: TIER_LABELS[p.tier], correct: true },
    ...wrongTiers.map(t => ({ text: TIER_LABELS[t], correct: false }))
  ]);
  return {
    q: `What tier is ${p.n} ranked in on our all-time list?`,
    options,
    fact: `${p.n} is ranked #${p.rk} overall — ${TIER_LABELS[p.tier]}.`,
    player: p
  };
}

function genStoryQ() {
  const storyPlayers = Object.keys(STORIES);
  const name = pickRandom(storyPlayers);
  const p = PLAYERS.find(pl => pl.n === name);
  if (!p) return genStatQ();
  const clues = {
    "Michael Jordan": "6 Finals MVPs in 6 trips, never needed Game 7",
    "LeBron James": "All-time leading scorer, 3-1 comeback in 2016",
    "Wilt Chamberlain": "100 points in a game, 50.4 PPG season average",
    "Stephen Curry": "First unanimous MVP, rejected by every Power 5 school",
    "Bill Russell": "11 rings in 13 seasons, first Black head coach",
    "Nikola Jokic": "Drafted 41st during a Taco Bell commercial, 3x MVP",
    "Ben Wallace": "Undrafted from Division II, won 4 DPOY awards",
    "Dennis Rodman": "7x rebounding champion at 6'7\", studied every shooter's spin",
    "Muggsy Bogues": "5'3\" and blocked Patrick Ewing, averaged 7.6 APG",
  };
  const clue = clues[name] || `Ranked #${p.rk} all-time, known as a "${p.arch}"`;
  const wrongs = shuffle(storyPlayers.filter(n => n !== name)).slice(0, 3);
  const options = shuffle([
    { text: name, correct: true },
    ...wrongs.map(n => ({ text: n, correct: false }))
  ]);
  return {
    q: `Who is described by: "${clue}"?`,
    options,
    fact: STORIES[name]?.substring(0, 120) + "...",
    player: p
  };
}

function genCompareQ() {
  const stat = pickRandom([
    { key: "ppg", label: "higher career PPG" },
    { key: "rpg", label: "more career RPG" },
    { key: "apg", label: "more career APG" },
    { key: "rng", label: "more championship rings" },
  ]);
  const [a, b] = pickRandom(PLAYERS.filter(p => p[stat.key] > 0), 2);
  if (!a || !b) return genStatQ();
  const winner = a[stat.key] >= b[stat.key] ? a : b;
  const loser = winner === a ? b : a;
  const options = shuffle([
    { text: winner.n, correct: true },
    { text: loser.n, correct: false },
  ]);
  // Pad to 4 options
  const extras = shuffle(PLAYERS.filter(p => p.rk !== winner.rk && p.rk !== loser.rk)).slice(0, 2);
  extras.forEach(e => options.push({ text: e.n, correct: false }));
  const finalOptions = shuffle(options).slice(0, 4);
  return {
    q: `Who has ${stat.label}: ${a.n} or ${b.n}?`,
    options: finalOptions,
    fact: `${winner.n}: ${winner[stat.key]} ${stat.key.toUpperCase()} vs ${loser.n}: ${loser[stat.key]}`,
    player: winner
  };
}

function genNicknameQ() {
  const nicknames = [
    { name: "Michael Jordan", nick: "Air Jordan / His Airness" },
    { name: "LeBron James", nick: "King James" },
    { name: "Kareem Abdul-Jabbar", nick: "Cap / The Tower from Power" },
    { name: "Magic Johnson", nick: "Magic" },
    { name: "Shaquille O'Neal", nick: "Shaq / The Diesel" },
    { name: "Kobe Bryant", nick: "Black Mamba" },
    { name: "Allen Iverson", nick: "The Answer" },
    { name: "Hakeem Olajuwon", nick: "The Dream" },
    { name: "Charles Barkley", nick: "The Round Mound of Rebound" },
    { name: "Dominique Wilkins", nick: "The Human Highlight Film" },
    { name: "Julius Erving", nick: "Dr. J" },
    { name: "Pete Maravich", nick: "Pistol Pete" },
    { name: "George Gervin", nick: "The Iceman" },
    { name: "Walt Frazier", nick: "Clyde" },
    { name: "Giannis Antetokounmpo", nick: "The Greek Freak" },
    { name: "Kevin Durant", nick: "The Slim Reaper / KD" },
    { name: "Tim Duncan", nick: "The Big Fundamental" },
    { name: "Karl Malone", nick: "The Mailman" },
    { name: "John Stockton", nick: "Stock" },
    { name: "Gary Payton", nick: "The Glove" },
  ];
  const item = pickRandom(nicknames);
  const p = PLAYERS.find(pl => pl.n === item.name);
  if (!p) return genStatQ();
  const wrongs = shuffle(nicknames.filter(n => n.name !== item.name)).slice(0, 3);
  const options = shuffle([
    { text: item.name, correct: true },
    ...wrongs.map(w => ({ text: w.name, correct: false }))
  ]);
  return {
    q: `Who is known as "${item.nick}"?`,
    options,
    fact: `${item.name} earned the nickname "${item.nick}."`,
    player: p
  };
}

// ══════════════════════════════════════════════
//  COMPONENTS
// ══════════════════════════════════════════════

// ── Nav Button ──
const NavBtn = ({ label, icon, active, onClick }) => (
  <button onClick={onClick} style={{
    background: active ? "rgba(255,255,255,0.12)" : "transparent",
    border: "none", color: active ? "#fff" : "rgba(255,255,255,0.55)",
    padding: "10px 16px", borderRadius: 10, cursor: "pointer",
    fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600,
    display: "flex", alignItems: "center", gap: 7, transition: "all 0.2s",
    whiteSpace: "nowrap",
  }}>
    <span style={{ fontSize: 17 }}>{icon}</span>{label}
  </button>
);

// ── Player Card ──
const PlayerCard = ({ player, onClick, compact }) => {
  const abbr = getTeamAbbr(player.tm);
  const colors = TC[abbr] || ["#333","#666"];
  return (
    <div onClick={() => onClick?.(player)} style={{
      background: `linear-gradient(135deg, ${colors[0]}22, ${colors[0]}08)`,
      border: `1px solid ${colors[0]}33`,
      borderRadius: 14, padding: compact ? "12px 14px" : "16px 18px",
      cursor: onClick ? "pointer" : "default",
      transition: "all 0.25s", position: "relative", overflow: "hidden",
    }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${colors[0]}22`; }}
       onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: compact ? 6 : 10 }}>
        <div>
          <div style={{ fontSize: compact ? 11 : 12, color: colors[0], fontWeight: 700, letterSpacing: 1, fontFamily: "'JetBrains Mono',monospace" }}>#{player.rk}</div>
          <div style={{ fontSize: compact ? 15 : 18, fontWeight: 800, color: "#fff", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.2 }}>{player.n}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{player.tm}</div>
        </div>
        <div style={{ background: TIER_COLORS[player.tier], color: player.tier <= 2 ? "#000" : "#fff", fontSize: 9, fontWeight: 800, padding: "3px 8px", borderRadius: 20, letterSpacing: 0.5, textTransform: "uppercase" }}>
          {TIER_LABELS[player.tier]}
        </div>
      </div>
      {!compact && (
        <div style={{ display: "flex", gap: 12, fontSize: 12, color: "rgba(255,255,255,0.7)", fontFamily: "'JetBrains Mono',monospace" }}>
          <span>{player.ppg} PPG</span>
          <span>{player.rpg} RPG</span>
          <span>{player.apg} APG</span>
          <span style={{ color: colors[0] }}>{player.pos}</span>
        </div>
      )}
      {!compact && (
        <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
          {player.rng > 0 && <span style={{ fontSize: 10, background: "rgba(255,215,0,0.15)", color: "#FFD700", padding: "2px 7px", borderRadius: 10 }}>🏆×{player.rng}</span>}
          {player.mvp > 0 && <span style={{ fontSize: 10, background: "rgba(255,255,255,0.08)", color: "#fff", padding: "2px 7px", borderRadius: 10 }}>MVP×{player.mvp}</span>}
          {player.hof === 1 && <span style={{ fontSize: 10, background: "rgba(255,215,0,0.1)", color: "#DAA520", padding: "2px 7px", borderRadius: 10 }}>HOF</span>}
          {player.intl === 1 && <span style={{ fontSize: 10, background: "rgba(0,150,255,0.1)", color: "#64B5F6", padding: "2px 7px", borderRadius: 10 }}>🌍 Intl</span>}
        </div>
      )}
    </div>
  );
};

// ── Player Detail Modal ──
const PlayerDetail = ({ player, onClose }) => {
  if (!player) return null;
  const abbr = getTeamAbbr(player.tm);
  const colors = TC[abbr] || ["#555","#888"];
  const story = STORIES[player.n];
  const spgAst = needsAsterisk(player, "spg");
  const bpgAst = needsAsterisk(player, "bpg");

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
         onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#111", borderRadius: 20, maxWidth: 520, width: "100%", maxHeight: "85vh", overflow: "auto",
        border: `1px solid ${colors[0]}44`, position: "relative",
      }}>
        <div style={{ background: `linear-gradient(135deg, ${colors[0]}44, ${colors[0]}11)`, padding: "28px 24px 20px" }}>
          <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 16 }}>✕</button>
          <div style={{ fontSize: 12, color: colors[0], fontWeight: 700, letterSpacing: 1.5, fontFamily: "'JetBrains Mono',monospace" }}>#{player.rk} · {TIER_LABELS[player.tier]}</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", fontFamily: "'DM Sans',sans-serif", marginTop: 4 }}>{player.n}</div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>{player.tm} · {player.pos} · {player.ht} · {player.yr}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{player.arch} · {player.era}</div>
        </div>
        <div style={{ padding: "20px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 }}>
            {[
              { label: "PPG", val: player.ppg },
              { label: "RPG", val: player.rpg },
              { label: "APG", val: player.apg },
              { label: `SPG${spgAst ? " *" : ""}`, val: player.spg },
              { label: `BPG${bpgAst ? " *" : ""}`, val: player.bpg },
              { label: "Rings", val: player.rng },
            ].map(s => (
              <div key={s.label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", fontFamily: "'JetBrains Mono',monospace" }}>{s.val}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginTop: 2, letterSpacing: 0.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
          {(spgAst || bpgAst) && (
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 14, fontStyle: "italic", padding: "8px 10px", background: "rgba(255,255,255,0.03)", borderRadius: 8 }}>
              * {spgAst && getAsteriskNote("spg")}{spgAst && bpgAst && " · "}{bpgAst && getAsteriskNote("bpg")}
              {(spgAst || bpgAst) && <><br/>For pre-1973 players, film study suggests Russell averaged ~8-10 BPG and Wilt ~8 BPG equivalent. Their dominance is reflected in rebounding, FG% defense, and win-loss records instead.</>}
            </div>
          )}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
            {player.mvp > 0 && <Badge label={`${player.mvp}× MVP`} color="#FFD700" />}
            {player.fmvp > 0 && <Badge label={`${player.fmvp}× Finals MVP`} color="#FF8C00" />}
            {player.dpoy > 0 && <Badge label={`${player.dpoy}× DPOY`} color="#4CAF50" />}
            {player.asg > 0 && <Badge label={`${player.asg}× All-Star`} color="#2196F3" />}
            {player.anba > 0 && <Badge label={`${player.anba}× All-NBA`} color="#9C27B0" />}
            {player.adef > 0 && <Badge label={`${player.adef}× All-Def`} color="#00BCD4" />}
            {player.roy > 0 && <Badge label="ROY" color="#8BC34A" />}
            {player.hof === 1 && <Badge label="Hall of Fame" color="#DAA520" />}
            {player.intl === 1 && <Badge label="International" color="#64B5F6" />}
            {player.st > 0 && <Badge label={`${player.st}× Scoring Title`} color="#E91E63" />}
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>
            <strong style={{ color: "rgba(255,255,255,0.7)" }}>Draft:</strong> #{player.dp > 0 ? player.dp : "Undrafted"} · <strong style={{ color: "rgba(255,255,255,0.7)" }}>College:</strong> {player.col} · <strong style={{ color: "rgba(255,255,255,0.7)" }}>Teams:</strong> {player.at}
          </div>
          {story && (
            <div style={{ marginTop: 16, padding: 14, background: "rgba(255,255,255,0.03)", borderRadius: 10, borderLeft: `3px solid ${colors[0]}`, fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.6, fontStyle: "italic" }}>
              "{story}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Badge = ({ label, color }) => (
  <span style={{ fontSize: 10, background: `${color}18`, color, padding: "3px 8px", borderRadius: 10, fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span>
);

// ══════════════════════════════════════════════
//  MAIN APP
// ══════════════════════════════════════════════

export default function NBAVault() {
  const [view, setView] = useState("home");
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [teamFilter, setTeamFilter] = useState("ALL");

  // ── Quiz State ──
  const [quizQ, setQuizQ] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizBest, setQuizBest] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState(null);

  // ── Higher/Lower State ──
  const [hlCurrent, setHlCurrent] = useState(null);
  const [hlNext, setHlNext] = useState(null);
  const [hlStat, setHlStat] = useState("ppg");
  const [hlScore, setHlScore] = useState(0);
  const [hlBest, setHlBest] = useState(0);
  const [hlResult, setHlResult] = useState(null);

  // ── Rankings State ──
  const [rankStat, setRankStat] = useState("ppg");
  const [rankLimit, setRankLimit] = useState(25);

  // ── Search ──
  const [search, setSearch] = useState("");
  const [playerLimit, setPlayerLimit] = useState(60);

  const allTeams = useMemo(() => {
    const teams = [...new Set(PLAYERS.map(p => p.tm))].sort();
    return ["ALL", ...teams];
  }, []);

  const filteredPlayers = useMemo(() => {
    let list = PLAYERS;
    if (teamFilter !== "ALL") {
      list = list.filter(p => p.tm === teamFilter || p.at.includes(getTeamAbbr(teamFilter)));
    }
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(p => p.n.toLowerCase().includes(s) || p.tm.toLowerCase().includes(s) || p.arch.toLowerCase().includes(s));
    }
    return list;
  }, [teamFilter, search]);

  // Reset player limit when filters change
  useEffect(() => { setPlayerLimit(60); }, [teamFilter, search]);

  // ── Quiz Logic ──
  const newQuizQ = useCallback(() => {
    setQuizQ(generateQuestion());
    setQuizAnswered(null);
    setQuizFeedback(null);
  }, []);

  const answerQuiz = useCallback((opt) => {
    if (quizAnswered !== null) return;
    setQuizAnswered(opt);
    setQuizTotal(t => t + 1);
    if (opt.correct) {
      setQuizScore(s => s + 1);
      setQuizStreak(s => { const n = s + 1; if (n > quizBest) setQuizBest(n); return n; });
      setQuizFeedback("correct");
    } else {
      setQuizStreak(0);
      setQuizFeedback("wrong");
    }
  }, [quizAnswered, quizBest]);

  // ── Higher/Lower Logic ──
  const startHL = useCallback(() => {
    const [a, b] = pickRandom(PLAYERS.filter(p => p[hlStat] > 0), 2);
    setHlCurrent(a); setHlNext(b);
    setHlScore(0); setHlResult(null);
  }, [hlStat]);

  const guessHL = useCallback((guess) => {
    if (hlResult) return;
    const actual = hlNext[hlStat] >= hlCurrent[hlStat] ? "higher" : "lower";
    const tie = hlNext[hlStat] === hlCurrent[hlStat];
    if (guess === actual || tie) {
      setHlScore(s => { const n = s + 1; if (n > hlBest) setHlBest(n); return n; });
      setHlResult("correct");
      setTimeout(() => {
        const next = pickRandom(PLAYERS.filter(p => p[hlStat] > 0 && p.rk !== hlNext.rk));
        setHlCurrent(hlNext); setHlNext(next); setHlResult(null);
      }, 1200);
    } else {
      setHlResult("wrong");
    }
  }, [hlCurrent, hlNext, hlStat, hlBest, hlResult]);

  // ── Rankings Data ──
  const rankings = useMemo(() => {
    const list = [...filteredPlayers].sort((a, b) => b[rankStat] - a[rankStat]);
    return list.slice(0, rankLimit);
  }, [filteredPlayers, rankStat, rankLimit]);

  // ── Initialize quiz on view change ──
  useEffect(() => {
    if (view === "quiz" && !quizQ) newQuizQ();
    if (view === "higherLower" && !hlCurrent) startHL();
  }, [view]);

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=JetBrains+Mono:wght@400;600;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
        .fade-up { animation: fadeUp 0.4s ease-out; }
        .btn-hover:hover { filter: brightness(1.15); transform: translateY(-1px); }
        input, select { font-family: 'DM Sans', sans-serif; }
      `}</style>

      {/* ── Header ── */}
      <header style={{ background: "linear-gradient(180deg, #111 0%, #0a0a0a 100%)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "14px 20px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setView("home")}>
              <div style={{ fontSize: 26 }}>🏀</div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: -0.5, lineHeight: 1 }}>NBA VAULT</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", letterSpacing: 2, textTransform: "uppercase" }}>250 Greatest Players</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <select value={teamFilter} onChange={e => setTeamFilter(e.target.value)} style={{
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff",
                padding: "7px 12px", borderRadius: 8, fontSize: 12, cursor: "pointer", maxWidth: 160
              }}>
                {allTeams.map(t => <option key={t} value={t} style={{ background: "#222" }}>{t === "ALL" ? "🏀 All Teams" : t}</option>)}
              </select>
            </div>
          </div>
          <nav style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 2 }}>
            <NavBtn label="Home" icon="🏠" active={view==="home"} onClick={()=>setView("home")} />
            <NavBtn label="Trivia" icon="🧠" active={view==="quiz"} onClick={()=>setView("quiz")} />
            <NavBtn label="Higher/Lower" icon="⚡" active={view==="higherLower"} onClick={()=>setView("higherLower")} />
            <NavBtn label="Rankings" icon="📊" active={view==="rankings"} onClick={()=>setView("rankings")} />
            <NavBtn label="Eras" icon="📜" active={view==="eras"} onClick={()=>setView("eras")} />
            <NavBtn label="Players" icon="👤" active={view==="players"} onClick={()=>setView("players")} />
            <NavBtn label="Insights" icon="🔬" active={view==="insights"} onClick={()=>setView("insights")} />
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "20px 16px 60px" }}>
        {/* ═══ HOME ═══ */}
        {view === "home" && (
          <div className="fade-up">
            <div style={{ textAlign: "center", padding: "40px 0 30px" }}>
              <div style={{ fontSize: 42, marginBottom: 8 }}>🏀</div>
              <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1, lineHeight: 1.1 }}>NBA VAULT</h1>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 15, marginTop: 8, maxWidth: 480, margin: "8px auto 0" }}>
                Test your knowledge. Explore 75+ years of basketball history. Discover the stories behind the 250 greatest players ever.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginBottom: 30 }}>
              {[
                { icon: "🧠", title: "Trivia Challenge", desc: "14 question types: stats, nicknames, eras, draft picks, archetypes & more", view: "quiz", color: "#E91E63" },
                { icon: "⚡", title: "Higher or Lower", desc: "Compare players head-to-head. How long can you keep your streak alive?", view: "higherLower", color: "#FF9800" },
                { icon: "📊", title: "Stat Rankings", desc: "Sort by PPG, RPG, APG, rings, All-Stars & more. Filter by team.", view: "rankings", color: "#2196F3" },
                { icon: "📜", title: "Era Explorer", desc: "From pioneers to analytics: how the game evolved across 7 decades", view: "eras", color: "#9C27B0" },
                { icon: "👤", title: "Player Database", desc: "Full profiles, stories, and stat asterisks for all 250 players", view: "players", color: "#4CAF50" },
                { icon: "🔬", title: "Deep Insights", desc: "Birth months, adversity, draft steals, international pipeline & more", view: "insights", color: "#00BCD4" },
              ].map(card => (
                <div key={card.title} onClick={() => setView(card.view)} style={{
                  background: `linear-gradient(135deg, ${card.color}12, ${card.color}05)`,
                  border: `1px solid ${card.color}25`,
                  borderRadius: 16, padding: "22px 20px", cursor: "pointer",
                  transition: "all 0.25s",
                }} className="btn-hover">
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{card.icon}</div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "#fff", marginBottom: 4 }}>{card.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>{card.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, padding: "20px 22px", marginBottom: 20 }}>
              <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12, color: "rgba(255,255,255,0.7)" }}>🏆 GOAT Tier — The Top 15</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10 }}>
                {PLAYERS.filter(p => p.tier === 1).map(p => (
                  <PlayerCard key={p.rk} player={p} onClick={setSelectedPlayer} compact />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══ TRIVIA ═══ */}
        {view === "quiz" && (
          <div className="fade-up" style={{ maxWidth: 600, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 900 }}>🧠 Trivia Challenge</h2>
              <div style={{ display: "flex", gap: 14, fontSize: 13 }}>
                <span style={{ color: "#4CAF50" }}>✓ {quizScore}</span>
                <span style={{ color: "rgba(255,255,255,0.4)" }}>/ {quizTotal}</span>
                <span style={{ color: "#FF9800" }}>🔥 {quizStreak}</span>
                <span style={{ color: "rgba(255,255,255,0.3)" }}>Best: {quizBest}</span>
              </div>
            </div>
            {quizQ && (
              <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, padding: "24px 22px" }}>
                <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 20, lineHeight: 1.5, color: "#fff" }}>{quizQ.q}</div>
                <div style={{ display: "grid", gap: 10 }}>
                  {quizQ.options.map((opt, i) => {
                    let bg = "rgba(255,255,255,0.06)";
                    let border = "rgba(255,255,255,0.1)";
                    let col = "#fff";
                    if (quizAnswered) {
                      if (opt.correct) { bg = "rgba(76,175,80,0.2)"; border = "#4CAF50"; col = "#4CAF50"; }
                      else if (opt === quizAnswered && !opt.correct) { bg = "rgba(244,67,54,0.2)"; border = "#F44336"; col = "#F44336"; }
                    }
                    return (
                      <button key={i} onClick={() => answerQuiz(opt)} style={{
                        background: bg, border: `1px solid ${border}`, borderRadius: 12,
                        padding: "14px 18px", color: col, fontSize: 15, fontWeight: 600,
                        cursor: quizAnswered ? "default" : "pointer", textAlign: "left",
                        fontFamily: "'DM Sans',sans-serif", transition: "all 0.2s",
                      }}>
                        <span style={{ opacity: 0.4, marginRight: 10, fontSize: 12, fontFamily: "'JetBrains Mono',monospace" }}>{String.fromCharCode(65 + i)}</span>
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
                {quizFeedback && (
                  <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: quizFeedback === "correct" ? "rgba(76,175,80,0.1)" : "rgba(244,67,54,0.1)", fontSize: 13, color: quizFeedback === "correct" ? "#81C784" : "#EF9A9A", lineHeight: 1.6 }}>
                    <strong>{quizFeedback === "correct" ? "✓ Correct!" : "✕ Wrong!"}</strong> {quizQ.fact}
                  </div>
                )}
                {quizAnswered && (
                  <button onClick={newQuizQ} style={{
                    marginTop: 16, background: "rgba(255,255,255,0.1)", border: "none", color: "#fff",
                    padding: "12px 24px", borderRadius: 10, fontSize: 14, fontWeight: 700,
                    cursor: "pointer", width: "100%", fontFamily: "'DM Sans',sans-serif",
                  }} className="btn-hover">
                    Next Question →
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* ═══ HIGHER/LOWER ═══ */}
        {view === "higherLower" && (
          <div className="fade-up" style={{ maxWidth: 600, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h2 style={{ fontSize: 22, fontWeight: 900 }}>⚡ Higher or Lower</h2>
              <div style={{ display: "flex", gap: 12, fontSize: 13 }}>
                <span style={{ color: "#FF9800" }}>Score: {hlScore}</span>
                <span style={{ color: "rgba(255,255,255,0.3)" }}>Best: {hlBest}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {[{k:"ppg",l:"PPG"},{k:"rpg",l:"RPG"},{k:"apg",l:"APG"},{k:"rng",l:"Rings"},{k:"asg",l:"All-Stars"}].map(s => (
                <button key={s.k} onClick={() => { setHlStat(s.k); setHlCurrent(null); setHlNext(null); setHlScore(0); setHlResult(null); }}
                  style={{
                    background: hlStat === s.k ? "rgba(255,152,0,0.2)" : "rgba(255,255,255,0.06)",
                    border: `1px solid ${hlStat === s.k ? "#FF9800" : "rgba(255,255,255,0.1)"}`,
                    color: hlStat === s.k ? "#FF9800" : "rgba(255,255,255,0.6)",
                    padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer",
                    fontFamily: "'DM Sans',sans-serif",
                  }}>{s.l}</button>
              ))}
            </div>
            {hlCurrent && hlNext ? (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: "20px 22px", textAlign: "center" }}>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>Current Player</div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{hlCurrent.n}</div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: "#FF9800", marginTop: 8, fontFamily: "'JetBrains Mono',monospace" }}>
                    {hlCurrent[hlStat]} <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>{hlStat.toUpperCase()}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>{hlCurrent.tm} · {hlCurrent.pos}</div>
                </div>
                <div style={{ textAlign: "center", fontSize: 13, color: "rgba(255,255,255,0.3)", padding: "4px 0" }}>Does the next player have higher or lower {hlStat.toUpperCase()}?</div>
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: "20px 22px", textAlign: "center" }}>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>Next Player</div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{hlNext.n}</div>
                  {hlResult ? (
                    <div style={{ fontSize: 32, fontWeight: 900, color: hlResult === "correct" ? "#4CAF50" : "#F44336", marginTop: 8, fontFamily: "'JetBrains Mono',monospace" }}>
                      {hlNext[hlStat]} <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>{hlStat.toUpperCase()}</span>
                    </div>
                  ) : (
                    <div style={{ fontSize: 32, fontWeight: 900, color: "rgba(255,255,255,0.2)", marginTop: 8 }}>???</div>
                  )}
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>{hlNext.tm} · {hlNext.pos}</div>
                </div>
                {!hlResult && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <button onClick={() => guessHL("higher")} style={{ background: "rgba(76,175,80,0.15)", border: "1px solid rgba(76,175,80,0.3)", color: "#4CAF50", padding: "14px", borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }} className="btn-hover">
                      ↑ Higher
                    </button>
                    <button onClick={() => guessHL("lower")} style={{ background: "rgba(244,67,54,0.15)", border: "1px solid rgba(244,67,54,0.3)", color: "#F44336", padding: "14px", borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }} className="btn-hover">
                      ↓ Lower
                    </button>
                  </div>
                )}
                {hlResult === "wrong" && (
                  <button onClick={startHL} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", padding: "14px", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }} className="btn-hover">
                    Play Again (Score: {hlScore})
                  </button>
                )}
                {hlResult === "correct" && (
                  <div style={{ textAlign: "center", color: "#4CAF50", fontSize: 14, fontWeight: 700, animation: "pulse 0.6s" }}>✓ Correct! Next up...</div>
                )}
              </div>
            ) : (
              <button onClick={startHL} style={{ background: "rgba(255,152,0,0.2)", border: "1px solid rgba(255,152,0,0.3)", color: "#FF9800", padding: "16px 28px", borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: "pointer", width: "100%", fontFamily: "'DM Sans',sans-serif" }} className="btn-hover">
                Start Game
              </button>
            )}
          </div>
        )}

        {/* ═══ RANKINGS ═══ */}
        {view === "rankings" && (
          <div className="fade-up">
            <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 16 }}>📊 Stat Rankings</h2>
            <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              {[
                {k:"ppg",l:"PPG"},{k:"rpg",l:"RPG"},{k:"apg",l:"APG"},{k:"spg",l:"SPG"},{k:"bpg",l:"BPG"},
                {k:"rng",l:"Rings"},{k:"mvp",l:"MVPs"},{k:"asg",l:"All-Stars"},{k:"anba",l:"All-NBA"},{k:"adef",l:"All-Def"},
                {k:"dpoy",l:"DPOY"},{k:"fmvp",l:"Finals MVP"},{k:"st",l:"Scoring Titles"},
              ].map(s => (
                <button key={s.k} onClick={() => setRankStat(s.k)} style={{
                  background: rankStat === s.k ? "rgba(33,150,243,0.2)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${rankStat === s.k ? "#2196F3" : "rgba(255,255,255,0.08)"}`,
                  color: rankStat === s.k ? "#2196F3" : "rgba(255,255,255,0.5)",
                  padding: "5px 12px", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer",
                  fontFamily: "'DM Sans',sans-serif",
                }}>{s.l}</button>
              ))}
            </div>
            {(rankStat === "spg" || rankStat === "bpg") && (
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 12, fontStyle: "italic", padding: "8px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 8 }}>
                ⚠ {getAsteriskNote(rankStat)}. Pre-1973 players show 0.0 — their dominance was measured through rebounding, win records, and film study estimates (e.g., Russell ~8-10 BPG, Wilt ~8 BPG).
              </div>
            )}
            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "40px 1fr 80px 60px", gap: 0, padding: "10px 16px", fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span>#</span><span>Player</span><span style={{ textAlign: "right" }}>{rankStat.toUpperCase()}</span><span style={{ textAlign: "right" }}>Tier</span>
              </div>
              {rankings.map((p, i) => {
                const hasAst = needsAsterisk(p, rankStat);
                return (
                  <div key={p.rk} onClick={() => setSelectedPlayer(p)} style={{
                    display: "grid", gridTemplateColumns: "40px 1fr 80px 60px", gap: 0, padding: "10px 16px",
                    borderBottom: "1px solid rgba(255,255,255,0.03)", cursor: "pointer",
                    transition: "background 0.15s",
                  }} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
                     onMouseLeave={e => e.currentTarget.style.background = ""}>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "'JetBrains Mono',monospace" }}>{i + 1}</span>
                    <div>
                      <span style={{ fontSize: 14, fontWeight: 700 }}>{p.n}</span>
                      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginLeft: 6 }}>{p.tm}</span>
                    </div>
                    <span style={{ textAlign: "right", fontSize: 15, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", color: i < 3 ? "#FFD700" : "#fff" }}>
                      {p[rankStat]}{hasAst ? " *" : ""}
                    </span>
                    <span style={{ textAlign: "right", fontSize: 10, color: TIER_COLORS[p.tier] }}>{TIER_LABELS[p.tier]}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14, justifyContent: "center" }}>
              {[25, 50, 100].map(n => (
                <button key={n} onClick={() => setRankLimit(n)} style={{
                  background: rankLimit === n ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                  border: "none", color: rankLimit === n ? "#fff" : "rgba(255,255,255,0.4)",
                  padding: "6px 16px", borderRadius: 8, fontSize: 12, cursor: "pointer",
                  fontFamily: "'DM Sans',sans-serif", fontWeight: 600,
                }}>Top {n}</button>
              ))}
            </div>
          </div>
        )}

        {/* ═══ ERAS ═══ */}
        {view === "eras" && (
          <div className="fade-up">
            <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 16 }}>📜 Era Explorer</h2>
            <div style={{ display: "grid", gap: 16 }}>
              {ERAS.map(era => {
                const eraPlayers = filteredPlayers.filter(p => p.era === era.id).sort((a,b) => a.rk - b.rk);
                return (
                  <div key={era.id} style={{ background: `linear-gradient(135deg, ${era.color}12, ${era.color}05)`, border: `1px solid ${era.color}22`, borderRadius: 16, overflow: "hidden" }}>
                    <div style={{ padding: "20px 22px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                          <div style={{ fontSize: 11, color: era.color, fontWeight: 700, letterSpacing: 1.5 }}>{era.label}</div>
                          <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", marginTop: 2 }}>{era.sub}</div>
                        </div>
                        <div style={{ background: `${era.color}20`, color: era.color, fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20 }}>
                          {eraPlayers.length} players
                        </div>
                      </div>
                      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginTop: 10 }}>{era.desc}</p>
                    </div>
                    {eraPlayers.length > 0 && (
                      <div style={{ padding: "0 22px 18px" }}>
                        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
                          {eraPlayers.slice(0, 8).map(p => (
                            <div key={p.rk} onClick={() => setSelectedPlayer(p)} style={{
                              background: "rgba(255,255,255,0.05)", borderRadius: 10, padding: "8px 12px",
                              cursor: "pointer", minWidth: 120, flexShrink: 0,
                            }}>
                              <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap" }}>{p.n}</div>
                              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>#{p.rk} · {p.ppg} PPG</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ═══ PLAYERS ═══ */}
        {view === "players" && (
          <div className="fade-up">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
              <h2 style={{ fontSize: 22, fontWeight: 900 }}>👤 Player Database</h2>
              <input placeholder="Search players..." value={search} onChange={e => setSearch(e.target.value)} style={{
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff",
                padding: "8px 14px", borderRadius: 10, fontSize: 13, width: 220,
              }} />
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 14 }}>
              Showing {filteredPlayers.length} players {teamFilter !== "ALL" && `from ${teamFilter}`}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
              {filteredPlayers.slice(0, playerLimit).map(p => (
                <PlayerCard key={`${p.rk}-${p.n}`} player={p} onClick={setSelectedPlayer} />
              ))}
            </div>
            {filteredPlayers.length > playerLimit && (
              <button onClick={() => setPlayerLimit(l => l + 50)} style={{
                display: "block", margin: "18px auto 0", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.6)", padding: "10px 28px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer",
                fontFamily: "'DM Sans',sans-serif",
              }} className="btn-hover">
                Show More ({filteredPlayers.length - playerLimit} remaining)
              </button>
            )}
          </div>
        )}

        {/* ═══ INSIGHTS ═══ */}
        {view === "insights" && (
          <div className="fade-up" style={{ maxWidth: 720, margin: "0 auto" }}>
            <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 20 }}>🔬 Deep Insights</h2>

            {[
              {
                title: "🎯 The Adversity Effect",
                content: "70% of the consensus top 20 experienced moderate-to-extreme childhood adversity. But here's the twist — 65.7% of Black NBA players actually come from middle-class backgrounds. Economic advantage predicts ACCESS to the NBA. Adversity correlates with reaching the HIGHEST tier. Hardship provides motivational fuel that separates excellence from transcendence.",
                highlight: "Jordan, Bird, Russell, Iverson, LeBron, KD — all used 'chips on their shoulder' as psychological fuel. 6 of 10 consensus top-10 players have documented obsessive work ethic.",
              },
              {
                title: "🌍 The International Revolution",
                content: "International players went from near-zero to dominating MVP voting in 30 years. Currently 135 international players from 43 countries. 53% of NBA 7-footers are now international. 7 of the last 8 MVPs were won by international players.",
                highlight: "Jokic (Serbia, #41 pick), Giannis (Greece, #15 pick), Dirk, Luka, Wemby — the game's center of gravity has shifted globally.",
              },
              {
                title: "📐 The Wingspan Premium",
                content: "Wingspan-to-height ratio is now the most important secondary measurement. Average NBA height peaked at 6'7.2\" in 1986-87 and has declined to 6'6.3\". But wingspan matters more than ever.",
                highlight: "Wembanyama: 8'0\" wingspan on 7'4\" frame (+8\"). Kawhi: 7'3\" on 6'7\" (+8\"). Durant: 7'5\" on 6'10\" (+7\").",
              },
              {
                title: "🎲 Draft Position as Destiny?",
                content: "~62% of NBA 75 team were top-14 picks. Only ~8% were second-round selections. But 42% of McDonald's All-Americans played fewer than 25 career NBA games. Draft position predicts opportunity, not greatness.",
                highlight: "Greatest steals: Jokic #41, Ginobili #57, Rodman #27, Pippen #5 (from NAIA Central Arkansas). Ben Wallace went UNDRAFTED from Division II.",
              },
              {
                title: "👶 The Younger Sibling Effect",
                content: "Elite athletes are significantly more likely to be later-born children. Jordan: 4th of 5. Wilt: 6th of 9. Bird: 4th of 6. Kobe: youngest of 3. Playing up against older siblings builds resilience and skill.",
                highlight: "Notable exceptions: LeBron James and Kareem Abdul-Jabbar — both only children who found other ways to develop competitive fire.",
              },
              {
                title: "⚡ Multi-Sport Advantage",
                content: "Multi-sport athletes suffer major injuries at half the rate (25% vs 43%) and have higher PER ratings. Yet 73% of youth basketball players now specialize in basketball only, 58% before age 14.",
                highlight: "Tim Duncan was training for Olympic swimming. Hakeem played soccer until 15. Allen Iverson was Virginia's AP Player of the Year in BOTH basketball and football.",
              },
              {
                title: "📊 Stat Tracking History",
                content: "Steals and blocks weren't recorded until 1973-74. The 3-point line arrived in 1979-80. Turnovers weren't tracked until 1977-78. This means pre-1973 legends like Russell, Wilt, and Oscar have 0s in categories where they likely dominated.",
                highlight: "Film study estimates Russell at ~8-10 BPG and Wilt at ~8 BPG. Russell's shot-altering presence may have been the greatest defensive impact ever unmeasured.",
              },
              {
                title: "🏙️ Geographic Hotspots",
                content: "Washington D.C. produces NBA players at 5× the national average. Vermont has never produced an NBA player. California (443) and New York (441) lead in raw count, but Indiana leads per-capita among states.",
                highlight: "The AAU system has broadened geographic reach but also made basketball increasingly 'pay-to-play' — 71% of NBA players under 28 competed in AAU.",
              },
            ].map((insight, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: "20px 22px", marginBottom: 14 }}>
                <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>{insight.title}</div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: 12 }}>{insight.content}</p>
                <div style={{ padding: "10px 14px", background: "rgba(255,255,255,0.04)", borderRadius: 8, borderLeft: "3px solid rgba(255,152,0,0.5)", fontSize: 12, color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
                  💡 {insight.highlight}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── Player Detail Modal ── */}
      {selectedPlayer && <PlayerDetail player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />}

      {/* ── Footer ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "16px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
          NBA VAULT · 250 All-Time Greatest Players · Data compiled from ESPN, The Athletic, NBA 75, Bleacher Report, Bill Simmons & SLAM rankings
        </div>
      </footer>
    </div>
  );
}
