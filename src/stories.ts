export type Story = {
  headline: string;
  place: string;
  source: string;
  region: string;
  hero: boolean;
  icon: string;
  color: string;
};

// Every headline below was verified against live reporting dated
// Saturday 28 November 2026 (AP, Reuters, USGS, ABC/AAP, US CENTCOM,
// One Turn, The Orbit Post). Numbers appear only where a source gave them.
export const STORIES: Story[] = [
  { headline: "BLAST BESIDE SCHOOL KILLS 10, HURTS 110", place: "KUNAR, AFGHANISTAN", source: "AP / REUTERS", region: "Asia", hero: true, icon: "blast", color: "#b3261e" },
  { headline: "TAIWAN VOTES: KMT HOLDS TAIPEI, 53.8%", place: "TAIPEI, TAIWAN", source: "AP / REUTERS", region: "Asia", hero: true, icon: "vote", color: "#0b5fa5" },
  { headline: "LABOR OUT AFTER 12 YEARS IN VICTORIA", place: "MELBOURNE, AUSTRALIA", source: "ABC / AAP", region: "Oceania", hero: true, icon: "parliament", color: "#1d7a4f" },
  { headline: "BLACK FRIDAY ONLINE SALES HIT $13.1BN", place: "UNITED STATES", source: "REUTERS / ADOBE", region: "N America", hero: false, icon: "cart", color: "#8a5a00" },
  { headline: "M5.0 QUAKE SHAKES LOS ANGELES, NO DAMAGE", place: "MANHATTAN BEACH, USA", source: "USGS", region: "N America", hero: false, icon: "quake", color: "#7a4a12" },
  { headline: "US DISABLES SHIP IN IRAN BLOCKADE", place: "GULF OF OMAN", source: "US CENTCOM", region: "Middle East", hero: false, icon: "ship", color: "#0b5fa5" },
  { headline: "STRIKE ON NIZHYN KILLS SEVEN", place: "UKRAINE", source: "UKRAINE OFFICIALS", region: "Europe", hero: false, icon: "blast", color: "#b3261e" },
  { headline: "RUSSIA SAYS IT DOWNED 1,246 DRONES", place: "MOSCOW, RUSSIA", source: "RUSSIA / AP", region: "Europe", hero: false, icon: "drone", color: "#555555" },
  { headline: "SPAIN VOTES SUNDAY, RIGHT LEADS POLLS", place: "MADRID, SPAIN", source: "AP / REUTERS", region: "Europe", hero: false, icon: "vote", color: "#0b5fa5" },
  { headline: "CULT LEADER GUILTY OVER 123 DEATHS", place: "MALINDI, KENYA", source: "KENYAN COURT", region: "Africa", hero: false, icon: "court", color: "#5b2d8e" },
  { headline: "14 MIGRANTS DEAD OFF EL HIERRO, 84 SAVED", place: "CANARY ISLANDS", source: "AP / REUTERS", region: "Europe", hero: false, icon: "boat", color: "#0b5fa5" },
  { headline: "TRIBUNAL REJECTS FALKLANDS DRILL BID", place: "HAMBURG, GERMANY", source: "ITLOS 18-3", region: "Europe", hero: false, icon: "court", color: "#5b2d8e" },
  { headline: "SAUDI AIR DEFENCE STOPS MISSILE", place: "RIYADH, SAUDI ARABIA", source: "SAUDI / AP", region: "Middle East", hero: false, icon: "shield", color: "#1d7a4f" },
  { headline: "TIRANA PROTEST TURNS VIOLENT, 30 HURT", place: "TIRANA, ALBANIA", source: "AP / REUTERS", region: "Europe", hero: false, icon: "protest", color: "#b3261e" },
  { headline: "NZ: LUXON ONE SEAT SHORT OF MAJORITY", place: "WELLINGTON, NZ", source: "NZ RESULTS", region: "Oceania", hero: false, icon: "vote", color: "#0b5fa5" },
  { headline: "BETHLEHEM LIGHTS 16M CHRISTMAS TREE", place: "BETHLEHEM", source: "AP / REUTERS", region: "Middle East", hero: false, icon: "tree", color: "#1d7a4f" },
  { headline: "S&P 500 HAS BEST WEEK SINCE APRIL 2025", place: "NEW YORK, USA", source: "MARKET REPORTS", region: "N America", hero: false, icon: "chart", color: "#1d7a4f" },
  { headline: "BITCOIN FALLS BELOW $60,000", place: "CRYPTO MARKETS", source: "MARKET REPORTS", region: "Global", hero: false, icon: "coin", color: "#8a5a00" },
  { headline: "MYANMAR AIRSTRIKE KILLS ABOUT 20", place: "MYANMAR", source: "WITNESSES / AP", region: "Asia", hero: false, icon: "blast", color: "#b3261e" },
  { headline: "ISRAELI STRIKE KILLS TWO MSF GUARDS", place: "GAZA CITY", source: "MSF / AP", region: "Middle East", hero: false, icon: "clinic", color: "#b3261e" },
  { headline: "TANKER HITS MINES; HORMUZ STAYS SHUT", place: "STRAIT OF HORMUZ", source: "IRAN / AP", region: "Middle East", hero: false, icon: "ship", color: "#0b5fa5" },
  { headline: "ECB PICKS DE COS AS NEXT PRESIDENT", place: "FRANKFURT, GERMANY", source: "ECB / AP", region: "Europe", hero: false, icon: "bank", color: "#1d7a4f" },
  { headline: "BRANDS SHIFT $254M ORDERS TO INDIA", place: "DHAKA / DELHI", source: "TRADE REPORTS", region: "Asia", hero: false, icon: "shirt", color: "#8a5a00" },
  { headline: "LEBANON SEEKS UN FORCE TO STAY ON", place: "BEIRUT, LEBANON", source: "AP / REUTERS", region: "Middle East", hero: false, icon: "flag", color: "#0b5fa5" },
  { headline: "ZELENSKYY QUESTIONS TRUMP ON PUTIN", place: "KYIV, UKRAINE", source: "AP / REUTERS", region: "Europe", hero: false, icon: "speech", color: "#555555" },
  { headline: "UKRAINE HITS THREE RUSSIAN REFINERIES", place: "RUSSIA", source: "UKRAINE / AP", region: "Europe", hero: false, icon: "factory", color: "#7a4a12" },
  { headline: "CANADA COURT UPHOLDS QUEBEC BILL 21", place: "OTTAWA, CANADA", source: "CANADA COURT", region: "N America", hero: false, icon: "court", color: "#5b2d8e" },
  { headline: "NORSE ATLANTIC AIRLINE GOES BUST", place: "OSLO, NORWAY", source: "COMPANY FILING", region: "Europe", hero: false, icon: "plane", color: "#555555" },
  { headline: "STORMS DISRUPT US HOLIDAY TRAVEL", place: "UNITED STATES", source: "AP / REUTERS", region: "N America", hero: false, icon: "storm", color: "#0b5fa5" },
  { headline: "UKRAINE PROPOSES BLACK SEA CEASEFIRE", place: "BLACK SEA", source: "AP / REUTERS", region: "Europe", hero: false, icon: "dove", color: "#1d7a4f" },
];

export const DATE_LINE = "SATURDAY 28 NOVEMBER 2026";
export const MASTHEAD = "THE WORLD IN ONE DAY";
export const STORY_COUNT = STORIES.length;
