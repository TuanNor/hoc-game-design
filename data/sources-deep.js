// Nguồn cho phần đào sâu của các bài lộ trình chính. Ghi tác giả, năm, nơi đăng để tự tra.
window.GD = window.GD || {};
(function () {
  const S = GD.sourceCatalog, I = GD.sourceInfo;
  if (!S || !I) return;
  Object.assign(S, {
    newton90: { t: "The rocky road from actions to intentions (PhD thesis, Stanford; the tapping study)", by: "Elizabeth Newton", y: 1990 },
    cabal: { t: "The Cabal: Valve's Design Process for Creating Half-Life (Game Developer / Gamasutra)", by: "Ken Birdwell", y: 1999 },
    dde: { t: "Design, Dynamics, Experience (DDE): An Advancement of the MDA Framework for Game Design", by: "Wolfgang Walk, Daniel Görlich, Mark Barrett", y: 2017 },
    nisbett77: { t: "Telling more than we can know: Verbal reports on mental processes (Psychological Review)", by: "Richard Nisbett, Timothy Wilson", y: 1977 },
    seligman: { t: "Failure to escape traumatic shock (Journal of Experimental Psychology)", by: "Martin Seligman, Steven Maier", y: 1967 },
    fPattern: { t: "F-Shaped Pattern For Reading Web Content", by: "Jakob Nielsen, Nielsen Norman Group", y: 2006 },
    librande: { t: "One-Page Designs (GDC)", by: "Stone Librande", y: 2010 },
    lynch: { t: "The Image of the City", by: "Kevin Lynch", y: 1960 },
    appleton: { t: "The Experience of Landscape (prospect–refuge theory)", by: "Jay Appleton", y: 1975 },
    botw: { t: "Change and Constant: Breaking Conventions with The Legend of Zelda: Breath of the Wild (GDC)", by: "Hidemaro Fujibayashi, Satoru Takizawa, Takuhiro Dohta", y: 2017 },
    norman: { t: "The Design of Everyday Things", by: "Don Norman", y: 2013 },
    miyamoto11: { t: "Shigeru Miyamoto on World 1-1 of Super Mario Bros. (video interview, Eurogamer)", by: "Eurogamer", y: 2015 },
    thaler: { t: "Mental Accounting and Consumer Choice (Marketing Science)", by: "Richard Thaler", y: 1985 },
    prelec: { t: "The Red and the Black: Mental Accounting of Savings and Debt (Marketing Science)", by: "Drazen Prelec, George Loewenstein", y: 1998 },
    d3ah: { t: "Diablo III auction house closure announcement", by: "Blizzard Entertainment", y: 2013 },
    spotify: { t: "How to shuffle songs? (Spotify engineering blog)", by: "Lukáš Poláček, Spotify", y: 2014 },
    greenBrock: { t: "The role of transportation in the persuasiveness of public narratives (Journal of Personality and Social Psychology)", by: "Melanie Green, Timothy Brock", y: 2000 },
    halo3: { t: "Halo 3: How Microsoft Labs Invented a New Science of Play (Wired)", by: "Clive Thompson", y: 2007 },
    buehler: { t: "Exploring the “planning fallacy” (Journal of Personality and Social Psychology)", by: "Roger Buehler, Dale Griffin, Michael Ross", y: 1994 },
    nunes: { t: "The Endowed Progress Effect (Journal of Consumer Research)", by: "Joseph Nunes, Xavier Drèze", y: 2006 },
    suler: { t: "The Online Disinhibition Effect (CyberPsychology & Behavior)", by: "John Suler", y: 2004 },
    festinger: { t: "A Theory of Social Comparison Processes (Human Relations)", by: "Leon Festinger", y: 1954 },
    edmondson: { t: "Psychological Safety and Learning Behavior in Work Teams (Administrative Science Quarterly)", by: "Amy Edmondson", y: 1999 }
  });
  const add = (id, list) => { if (!I[id]) I[id] = { tags: ["nganh"], src: [] }; I[id].src = I[id].src.concat(list.filter(Boolean)); if (!I[id].tags.includes("goc")) I[id].tags = ["goc", ...I[id].tags]; };
  add("l01", [S.newton90, S.cabal]);
  add("l02", [S.sdtGames]);
  add("l03", [S.dde]);
  add("l05", [S.nisbett77]);
  add("l06", [S.botw]);
  add("l07", [S.seligman]);
  add("l08", [S.flow]);
  add("l09", [S.fPattern, S.librande]);
  add("l10", [S.prospect, S.endowment]);
  add("l11", [S.lynch, S.appleton, S.botw]);
  add("l12", [S.norman, S.miyamoto11]);
  add("l13", [S.thaler, S.prelec, S.d3ah]);
  add("l14", [S.spotify]);
  add("l15", [S.nielsenTime]);
  add("l16", [S.greenBrock]);
  add("l17", [S.halo3]);
  add("l18", [S.buehler, S.prospect]);
  add("l20", [S.nunes]);
  add("l21", [S.suler, S.festinger]);
  add("l22", [S.edmondson]);
})();
