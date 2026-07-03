export interface BookPost {
  slug: string;
  title: string;
  author: string;
  year: number;
  image: string;
  dek: string;
  caricatureCaption: string;
  takeaways: string[];
}

import darkPoolsImg from "@/assets/books/dark-pools.png";
import theQuantsImg from "@/assets/books/the-quants.png";
import flashBoysImg from "@/assets/books/flash-boys.png";
import numberGoUpImg from "@/assets/books/number-go-up.png";
import brokenMarketsImg from "@/assets/books/broken-markets.png";

export const books: BookPost[] = [
  {
    slug: "dark-pools",
    title: "Dark Pools",
    author: "Scott Patterson",
    year: 2012,
    image: darkPoolsImg,
    dek: "The rise of the machines that eat the stock market, and the secretive off-exchange venues where they hunt.",
    caricatureCaption: "Maeschler, cigar in hand, holding court over the machine he helped build.",
    takeaways: [
      "The modern stock market wasn't designed — it evolved, piece by piece, out of a decades-long arms race between human traders and the machines built to replace them.",
      "\"Dark pools\" are private trading venues where large orders are matched away from public exchanges, originally meant to protect big investors from moving the market — but they also created new shadows for predatory algorithms to hide in.",
      "Traders like Josh Levine believed cheap, transparent electronic trading would democratize Wall Street. Instead, speed and complexity became new forms of privilege that only the best-funded firms could afford.",
      "Levine was a self-taught programmer and self-described anti-establishment hacker who cut his teeth at Datek, a scrappy discount brokerage, building a system called Watcher in the early 1990s — a bare-bones tool that let Datek's traders route orders directly into Nasdaq's SOES system faster than the phone-based order desks at big banks could react.",
      "In 1996, Levine took what he'd learned from Watcher and built Island, an electronic communications network (ECN) designed to match buy and sell orders directly between traders, cutting out market makers entirely. Island lived in a nondescript server room above a strip club on Wall Street, run on a handful of cheap machines instead of the expensive mainframes used by the established exchanges.",
      "True to his hacker instincts, Levine wrote much of Island's early matching engine himself in C, prizing raw speed and minimalism over polish — he was openly contemptuous of bloated, over-engineered Wall Street software and believed a small, obsessively optimized codebase run by a handful of people could out-perform systems built by armies of bank engineers. Later versions of Island's infrastructure incorporated other lightweight, fast-iterating tools (including Perl scripts for internal operations) as the system scaled, but the matching core stayed lean by design.",
      "Levine is also credited as the architect of the \"maker-taker\" pricing model: Island paid a small rebate to traders who posted limit orders that added liquidity to the book (\"makers\") and charged a slightly larger fee to traders whose orders immediately matched against that liquidity (\"takers\"). The spread between the two fees was Island's profit, and the rebate gave traders a direct financial incentive to post tighter, deeper quotes.",
      "Maker-taker pricing was revolutionary because it flipped the market's incentives: instead of brokers being paid by market makers to route order flow to them (payment for order flow), Island paid the market itself — via its own participants — to supply liquidity. The model proved so effective at deepening order books and narrowing spreads that Nasdaq and the NYSE eventually adopted versions of it, and maker-taker fees remain the backbone of how most U.S. stock exchanges price trades today.",
      "Island grew from a fringe experiment into one of the largest sources of liquidity in Nasdaq stocks within a few years, proving that a tiny team with fast, minimal software could outcompete Wall Street's incumbents — a template every electronic exchange and dark pool that followed, for better or worse, would end up copying.",
      "High-frequency trading firms don't just react to the market faster than humans — they can see order flow a fraction of a second before everyone else and trade ahead of it, a structural edge invisible to ordinary investors.",
      "Regulation consistently lagged the technology. By the time rules caught up to one loophole, the fastest firms had already built three more.",
      "The book's real warning: when nobody fully understands a system anymore — not the regulators, not the exchanges, not even many of the people running it — a crash isn't a possibility, it's a matter of time.",
    ],
  },
  {
    slug: "the-quants",
    title: "The Quants",
    author: "Scott Patterson",
    year: 2010,
    image: theQuantsImg,
    dek: "How a small group of math PhDs built fortunes on models of the market — and how those models nearly destroyed it.",
    caricatureCaption: "A quant genius watching his own equations fail him in real time.",
    takeaways: [
      "A handful of physicists, mathematicians, and computer scientists — including Peter Muller, Ken Griffin, Cliff Asness, and Boaz Weinstein — believed markets could be reduced to statistical patterns and traded like physical systems.",
      "Their models worked spectacularly for years, generating enormous, steady returns that looked less like trading and more like printing money.",
      "The August 2007 \"quant quake\" showed the hidden danger: because so many funds used similar models and similar trades, a wave of forced deleveraging by one fund triggered a chain reaction across all of them within days.",
      "Diversification through mathematics is not the same as diversification through independence — funds that looked unrelated on paper were all making the same bets underneath.",
      "Leverage amplified genius into catastrophe. Small, reliable edges become existential risks when magnified 20 or 30 times over.",
      "The quants' deeper hubris was believing that markets, which are ultimately made of people and psychology, could be permanently tamed by equations — a belief the 2008 crisis punished brutally.",
    ],
  },
  {
    slug: "flash-boys",
    title: "Flash Boys",
    author: "Michael Lewis",
    year: 2014,
    image: flashBoysImg,
    dek: "A Wall Street revolt against high-frequency trading, told through the trader who discovered the market was rigged.",
    caricatureCaption: "Brad Katsuyama, watching the price disappear the instant before his order lands.",
    takeaways: [
      "Brad Katsuyama, a trader at RBC, noticed something strange: whenever he tried to buy a large stock position, prices would move against him across every exchange simultaneously, before his order even fully executed.",
      "The cause was speed itself — high-frequency traders, exploiting tiny differences in cable and network latency between exchanges, could see a piece of an incoming order and race ahead of it to profit from the rest.",
      "Stock exchanges profited by selling faster data feeds and co-located server space to the very firms exploiting these speed advantages, creating a built-in conflict of interest at the heart of the market's infrastructure.",
      "Fiber-optic and microwave networks were built solely to shave milliseconds — even microseconds — off the trip between exchanges, at enormous cost, purely to win a speed race invisible to ordinary investors.",
      "Katsuyama's response was to found IEX, an exchange built around a deliberate delay (a coiled 38-mile fiber cable) designed to neutralize the speed advantage and level the playing field.",
      "The book's central argument: the market wasn't broken by fraud in the traditional sense, but by legal, structural advantages so deeply embedded that almost nobody trading in it even knew they existed.",
    ],
  },
  {
    slug: "number-go-up",
    title: "Number Go Up",
    author: "Zeke Faux",
    year: 2023,
    image: numberGoUpImg,
    dek: "A journalist's journey into crypto's biggest boom, chasing the truth behind Tether, Sam Bankman-Fried, and \"number go up\" mania.",
    caricatureCaption: "A crypto founder in paradise, staring at a chart that only ever goes up — until it doesn't.",
    takeaways: [
      "Much of the crypto boom was driven less by technology and more by a simple psychological hook: the promise that the number on your screen would keep going up, regardless of underlying value.",
      "Faux's investigation into Tether — the stablecoin claiming to be backed 1-to-1 by real dollars — found reasons to doubt those reserves ever fully existed, yet Tether became the invisible fuel powering huge amounts of crypto trading worldwide.",
      "Sam Bankman-Fried and FTX were held up as crypto's responsible, rule-following face right up until the moment the exchange collapsed, revealing customer funds had been used to prop up a sister trading firm.",
      "Celebrity endorsements, DeFi jargon, and NFT hype served the same function again and again: giving speculative products a veneer of legitimacy that outran any real due diligence.",
      "In much of the developing world, crypto scams (including Southeast Asian \"pig butchering\" schemes) caused direct, devastating harm to ordinary people — a human cost often absent from Silicon Valley's boosterism.",
      "The book's throughline: when an asset's value depends entirely on convincing the next person to believe in it, the system isn't really finance — it's a story, and stories can collapse overnight.",
    ],
  },
  {
    slug: "broken-markets",
    title: "Broken Markets",
    author: "Sal Arnuk & Joseph Saluzzi",
    year: 2012,
    image: brokenMarketsImg,
    dek: "Two market-structure insiders explain how high-frequency trading turned the stock market into a rigged casino for ordinary investors.",
    caricatureCaption: "An ordinary investor, unaware of the predators circling just beneath the trading floor.",
    takeaways: [
      "Regulation NMS and the fragmentation of exchanges into dozens of competing venues was sold as pro-competition reform, but mainly created new gaps for high-speed intermediaries to exploit.",
      "Arnuk and Saluzzi describe specific predatory strategies — like order anticipation and quote stuffing — that let fast traders detect and front-run the intentions of slower, real investors.",
      "Liquidity provided by high-frequency traders is often illusory: it can vanish in an instant precisely when ordinary investors need it most, worsening rather than cushioning volatile moves.",
      "The 2010 \"Flash Crash,\" where the Dow plunged nearly 1,000 points in minutes before recovering, is presented as the clearest proof that automated market structure can spiral out of control faster than any human can react.",
      "Retail and long-term investors bear a hidden tax: the extra cost of trading against faster, better-informed algorithms, even if it never shows up as a visible fee on a brokerage statement.",
      "The authors argue markets should be re-engineered to reward genuine long-term investment and price discovery, not raw speed — a call for structural reform rather than just better technology.",
    ],
  },
];

export function getBookBySlug(slug: string): BookPost | undefined {
  return books.find((b) => b.slug === slug);
}
