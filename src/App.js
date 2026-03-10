import React, { useState, useMemo } from "react";

const CATEGORIES = [
  {
    id: "neighborhood",
    label: "🏘️ Neighborhood News",
    color: "#0EA5E9",
    priority: 1,
    description: "Hyperlocal ward & locality-level news sources",
    subcategories: [
      {
        id: "nbr-primary",
        label: "Primary Hyperlocal Platforms",
        priority: "P1",
        sources: [
          { name: "Residents Watch", url: "https://residentswatch.in", trust: 5, instagram: null, twitter: null, type: "Website", note: "Only hyperlocal site dedicated to Bangalore neighbourhood news. Covers HSR, Bellandur, Koramangala, Indiranagar, Whitefield, Malleswaram & more. Also has WhatsApp channel." },
          { name: "Bangalore Beat – Hyperlocal", url: "https://bangalorebeat.com", trust: 4, instagram: null, twitter: null, type: "Website", note: "Claims street/ward-level coverage across every Bangalore neighbourhood" },
          { name: "Our Bangalore Weekly", url: "https://ourbangaloreweekly.com", trust: 3, instagram: null, twitter: null, type: "Website", note: "Community-driven neighbourhood stories" },
        ]
      },
      {
        id: "nbr-localities",
        label: "Locality-Specific Pages & Groups",
        priority: "P1",
        sources: [
          { name: "r/koramangala (Reddit)", url: "https://reddit.com/r/koramangala", trust: 3, instagram: null, twitter: null, type: "Reddit", note: "Startup belt; food, civic, events" },
          { name: "r/Indiranagar (Reddit)", url: "https://reddit.com/r/bangalore", trust: 3, instagram: null, twitter: null, type: "Reddit", note: "Use r/bangalore filtered by flair" },
          { name: "Whitefield Rising (Facebook)", url: "https://www.facebook.com/groups/whitefield.rising", trust: 4, instagram: null, twitter: null, type: "Facebook Group", note: "Active civic group for Whitefield residents" },
          { name: "HSR Layout Residents (Facebook)", url: "https://www.facebook.com/groups/hsrlayout", trust: 3, instagram: null, twitter: null, type: "Facebook Group", note: "Neighbourhood issues & events" },
          { name: "Bellanduru Jothege", url: "https://residentswatch.in/category/bellandur-news", trust: 4, instagram: null, twitter: null, type: "Citizen Group", note: "Public meetups between citizens & ward officials; covered on Residents Watch" },
        ]
      },
      {
        id: "nbr-civic",
        label: "Ward-Level Civic Coverage",
        priority: "P2",
        sources: [
          { name: "BBMP Ward Dashboard", url: "https://bbmp.gov.in/ward-details", trust: 5, instagram: null, twitter: "@bbmpcomm", type: "Govt Website", note: "Official ward-level issues, complaints, budgets" },
          { name: "Jana Parichaya (BBMP portal)", url: "https://janaparichaya.karnataka.gov.in", trust: 5, instagram: null, twitter: null, type: "Govt Portal", note: "Karnataka citizen services – ward-linked" },
          { name: "Fix My Street India", url: "https://fixmystreet.in", trust: 3, instagram: null, twitter: null, type: "Civic Tool", note: "Report potholes, streetlights etc by locality" },
          { name: "Ugly Indian Instagram (Localities)", url: "https://instagram.com/theuglyindian", trust: 4, instagram: "@theuglyindian", twitter: "@TheUglyIndian", type: "Instagram", note: "Before/after civic cleanup by neighbourhood" },
        ]
      },
      {
        id: "nbr-old",
        label: "Old Bangalore & Heritage Neighbourhoods",
        priority: "P2",
        sources: [
          { name: "Malleswaram Pages", url: "https://instagram.com/malleswaramofficial", trust: 3, instagram: "@malleswaramofficial", twitter: null, type: "Instagram", note: "Traditional north Bangalore neighbourhood" },
          { name: "Jayanagar Residents Forum", url: "https://reddit.com/r/bangalore", trust: 3, instagram: null, twitter: null, type: "Reddit", note: "Search r/bangalore + Jayanagar flair" },
          { name: "Basavanagudi Community (Facebook)", url: "https://www.facebook.com/groups/basavanagudi", trust: 3, instagram: null, twitter: null, type: "Facebook Group", note: "Pete-area heritage and civic updates" },
          { name: "Bengaluru Prayana (Neighbourhood Walks)", url: "https://bengaluruprayana.com", trust: 4, instagram: "@bengaluruprayana", twitter: null, type: "Website", note: "Heritage neighbourhood guides & walking tours" },
        ]
      },
      {
        id: "nbr-east",
        label: "East Bangalore / Tech Corridor",
        priority: "P2",
        sources: [
          { name: "Whitefield News (ResidentsWatch)", url: "https://residentswatch.in/category/whitefield-news", trust: 4, instagram: null, twitter: null, type: "Website", note: "IT hub local issues" },
          { name: "Electronic City Residents (Facebook)", url: "https://www.facebook.com/groups/electroniccityresidents", trust: 3, instagram: null, twitter: null, type: "Facebook Group" },
          { name: "KR Puram / Marathahalli Updates", url: "https://residentswatch.in", trust: 3, instagram: null, twitter: null, type: "Website", note: "Check ResidentsWatch KR Puram tag" },
          { name: "Sarjapur Road Community", url: "https://www.facebook.com/groups/sarjapuraroadcommunity", trust: 3, instagram: null, twitter: null, type: "Facebook Group" },
        ]
      }
    ]
  },
  {
    id: "food",
    label: "🍛 Food & Restaurant Events",
    color: "#F97316",
    priority: 2,
    description: "Food festivals, dining events, blogs & restaurant discovery",
    subcategories: [
      {
        id: "food-events",
        label: "Food Festival & Event Trackers",
        priority: "P1",
        sources: [
          { name: "AllEvents – Food & Drinks Bangalore", url: "https://allevents.in/bangalore/food-drinks", trust: 4, instagram: null, twitter: null, type: "Website", note: "Live calendar of food festivals & dining events in 2025–26" },
          { name: "Eventbrite – Food Festivals Bangalore", url: "https://eventbrite.com/d/india--bangalore/food-festivals", trust: 4, instagram: "@eventbrite", twitter: "@eventbrite", type: "Website", note: "Ticketed food events & masterclasses" },
          { name: "10times – F&B Events Bengaluru", url: "https://10times.com/bengaluru-in/food-beverage", trust: 4, instagram: null, twitter: null, type: "Website", note: "B2B + consumer food expos and festivals" },
          { name: "Zomato Events – Bangalore", url: "https://zomato.com/events/bangalore", trust: 4, instagram: "@zomato", twitter: "@zomato", type: "App+Website", note: "Restaurant-hosted events & promos" },
          { name: "Tickets99 – Food Events", url: "https://tickets99.com/blog/upcoming-food-fest-in-bangalore-2024", trust: 3, instagram: null, twitter: null, type: "Website", note: "Tracks food fests like Food City with 500+ stalls" },
        ]
      },
      {
        id: "food-recurring",
        label: "Recurring Dining Festivals",
        priority: "P1",
        sources: [
          { name: "Swiggy GIRF (Great Indian Restaurant Festival)", url: "https://swiggy.com/dineout", trust: 5, instagram: "@swiggy", twitter: "@swiggy", type: "App", note: "Annual multi-city dining festival; Bangalore included; 7000+ restaurants" },
          { name: "Zomato Restaurant Week", url: "https://zomato.com/bangalore", trust: 5, instagram: "@zomato", twitter: "@zomato", type: "App", note: "Periodic city-wide dining deals" },
          { name: "India International Coffee Festival", url: "https://iicf.in", trust: 5, instagram: "@indiainternationalcoffeefestival", twitter: null, type: "Website", note: "Annual Bangalore edition; craft coffee scene" },
          { name: "Sunday Soul Sante Food Section", url: "https://instagram.com/sundaysoulsante", trust: 4, instagram: "@sundaysoulsante", twitter: null, type: "Instagram", note: "Regular flea market with artisanal food stalls" },
          { name: "Wilderfest Bangalore (Vegan)", url: "https://wilderfest.com", trust: 4, instagram: "@wilderfest", twitter: null, type: "Website", note: "India's largest vegan food festival" },
        ]
      },
      {
        id: "food-blogs",
        label: "Top Bangalore Food Blogs & Reviews",
        priority: "P1",
        sources: [
          { name: "LBB Bangalore – Food", url: "https://lbb.in/bangalore/food", trust: 4, instagram: "@lbb_bangalore", twitter: "@lbb_in", type: "App+Website", note: "Hyperlocal curated food discoveries & openings" },
          { name: "Curly Tales – Bengaluru Food", url: "https://curlytales.com/category/bengaluru", trust: 4, instagram: "@curlytales", twitter: "@curlytales", type: "Website", note: "Covers food festivals, new restaurant openings" },
          { name: "Hungry Forever – Bangalore", url: "https://hungryforever.net/tag/bangalore", trust: 4, instagram: "@hungryforever", twitter: null, type: "Website", note: "Thorough reviews & food event coverage" },
          { name: "Bangalore Beat – Food Section", url: "https://bangalorebeat.com", trust: 3, instagram: null, twitter: null, type: "Website", note: "Historic eateries & Instagrammable cafés lists" },
          { name: "Magicpin Blog – Bangalore Food", url: "https://magicpin.in/blog", trust: 3, instagram: "@magicpin", twitter: "@magicpin", type: "App+Website", note: "Restaurant deals + food blog roundups" },
        ]
      },
      {
        id: "food-influencers",
        label: "Key Food Influencers & Accounts",
        priority: "P2",
        sources: [
          { name: "Bangaloreepicure (@bangaloreepicure)", url: "https://instagram.com/bangaloreepicure", trust: 4, instagram: "@bangaloreepicure", twitter: null, type: "Instagram", note: "205K followers; Naveen Suresh; street food to fine dining. Co-founder of Food Bloggers of Bangalore" },
          { name: "Food Bloggers Bangalore (@fbablore)", url: "https://instagram.com/fbablore", trust: 4, instagram: "@fbablore", twitter: null, type: "Instagram", note: "21K followers; collective of bloggers; tag #fbab" },
          { name: "Saffron Trail (@saffrontrail)", url: "https://instagram.com/saffrontrail", trust: 4, instagram: "@saffrontrail", twitter: null, type: "Instagram", note: "113K followers; Dr. Nandita Iyer; healthy vegetarian" },
          { name: "Bangalore Food Junkies", url: "https://instagram.com/bangalorefoodjunkies", trust: 3, instagram: "@bangalorefoodjunkies", twitter: null, type: "Instagram", note: "Collaborative; wide restaurant & street food coverage" },
          { name: "The Bangalore Food Harem", url: "https://instagram.com/thebangalorefoodharem", trust: 3, instagram: "@thebangalorefoodharem", twitter: null, type: "Instagram", note: "Diverse restaurant reviews; strong local cred" },
          { name: "Feelingbites (@feelingbites)", url: "https://instagram.com/feelingbites", trust: 3, instagram: "@feelingbites", twitter: null, type: "Instagram", note: "Abhinav & Drishti; food + travel combo" },
        ]
      },
      {
        id: "food-new",
        label: "New Openings & Trending Spots",
        priority: "P2",
        sources: [
          { name: "LBB – New in Bangalore", url: "https://lbb.in/bangalore/new", trust: 4, instagram: "@lbb_bangalore", twitter: null, type: "Website", note: "Best source for new restaurant & café launches" },
          { name: "Zomato Trending Bangalore", url: "https://zomato.com/bangalore/trending-restaurants", trust: 4, instagram: "@zomato", twitter: null, type: "App", note: "Algorithm-driven trending spots" },
          { name: "Swiggy Dineout – New Restaurants", url: "https://swiggy.com/dineout/bangalore", trust: 4, instagram: null, twitter: null, type: "App", note: "Filter by newest on Dineout" },
          { name: "Eazy Diner – Bangalore", url: "https://eazydiner.com/bangalore", trust: 3, instagram: "@eazydiner", twitter: "@EazyDiner", type: "App+Website", note: "Fine dining & special experiences; also tracks events" },
        ]
      },
      {
        id: "food-markets",
        label: "Food Markets & Street Food",
        priority: "P2",
        sources: [
          { name: "India Organic Farmers Market BLR", url: "https://instagram.com/india_organic_farmers_market", trust: 4, instagram: "@india_organic_farmers_market", twitter: null, type: "Instagram", note: "Weekend market; artisan & organic produce" },
          { name: "KR Market / Flower Market Area", url: "https://bengaluruprayana.com", trust: 4, instagram: null, twitter: null, type: "Physical Location", note: "Historic market with food walks nearby; check Bengaluru Prayana for tours" },
          { name: "Bangalore Breakfast Walks", url: "https://instagram.com/bangaloreepicure", trust: 4, instagram: "@bangaloreepicure", twitter: null, type: "Instagram", note: "Co-founded by Naveen Suresh; guided street food trails" },
          { name: "Grand Flea Market (Food Stalls)", url: "https://instagram.com/grandfleamarket.events", trust: 3, instagram: "@grandfleamarket.events", twitter: null, type: "Instagram", note: "23K followers; periodic flea + food pop-ups" },
        ]
      }
    ]
  },
  {
    id: "news",
    label: "📰 News & Media",
    color: "#FF6B35",
    priority: 3,
    description: "Primary news sources for breaking & local stories",
    subcategories: [
      {
        id: "news-major",
        label: "Major News Sites",
        priority: "P1",
        sources: [
          { name: "Deccan Herald – Bengaluru", url: "https://www.deccanherald.com/india/karnataka/bengaluru", trust: 5, instagram: "@deccanherald", twitter: "@DeccanHerald", type: "Website" },
          { name: "Times of India – Bangalore", url: "https://timesofindia.indiatimes.com/city/bangalore", trust: 5, instagram: "@timesofindia", twitter: "@TOIBengaluru", type: "Website" },
          { name: "Indian Express – Bangalore", url: "https://indianexpress.com/section/cities/bangalore/", trust: 5, instagram: "@indianexpress", twitter: "@IndianExpress", type: "Website" },
          { name: "Hindustan Times – Bengaluru", url: "https://www.hindustantimes.com/cities/bengaluru-news", trust: 5, instagram: "@hindustantimes", twitter: "@htTweets", type: "Website" },
          { name: "NDTV – Bangalore", url: "https://www.ndtv.com/bangalore-news", trust: 5, instagram: "@ndtv", twitter: "@ndtv", type: "Website" },
        ]
      },
      {
        id: "news-local",
        label: "Local-First Digital Outlets",
        priority: "P1",
        sources: [
          { name: "BLR Post", url: "https://blrpost.com", trust: 4, instagram: "@blrpost", twitter: "@blrpost", type: "Website", note: "Bengaluru-only coverage" },
          { name: "Bangalore Mirror", url: "https://bangaloremirror.indiatimes.com", trust: 4, instagram: "@bangaloremirror", twitter: "@BangaloreMirror", type: "Website" },
          { name: "Our Bangalore Weekly", url: "https://ourbangaloreweekly.com", trust: 3, instagram: null, twitter: null, type: "Website", note: "Hyperlocal community news" },
          { name: "The Better India – Bangalore", url: "https://thebetterindia.com/bangalore", trust: 4, instagram: "@thebetterindia", twitter: "@TheBetterIndia", type: "Website", note: "Positive & solution stories" },
        ]
      },
      {
        id: "news-social",
        label: "Social-First News Accounts",
        priority: "P2",
        sources: [
          { name: "Namma Bengaluru", url: "https://instagram.com/nammabengaluroo", trust: 3, instagram: "@nammabengaluroo", twitter: null, type: "Instagram", note: "329K followers, real-time news" },
          { name: "Bangalore Times", url: "https://instagram.com/bangalore_times", trust: 3, instagram: "@bangalore_times", twitter: "@BangaloreTimes1", type: "Instagram", note: "321K followers" },
          { name: "Bangalore Insider", url: "https://instagram.com/bangaloreinsider", trust: 3, instagram: "@bangaloreinsider", twitter: null, type: "Instagram", note: "65K followers, local insider news" },
          { name: "r/bangalore", url: "https://reddit.com/r/bangalore", trust: 2, instagram: null, twitter: null, type: "Reddit", note: "Highly active; citizen reports & discussions" },
        ]
      }
    ]
  },
  {
    id: "events",
    label: "🎪 Events & Entertainment",
    color: "#7C3AED",
    priority: 4,
    description: "Event discovery platforms and community calendars",
    subcategories: [
      {
        id: "events-platforms",
        label: "Event Discovery Platforms",
        priority: "P1",
        sources: [
          { name: "BookMyShow – Bangalore", url: "https://in.bookmyshow.com/explore/events-bangalore", trust: 5, instagram: "@bookmyshow", twitter: "@bookmyshow", type: "App+Website", note: "Concerts, theatre, sports" },
          { name: "District App", url: "https://district.in", trust: 4, instagram: "@district.in", twitter: null, type: "App", note: "Curated events, nightlife" },
          { name: "Insider.in", url: "https://insider.in/bangalore", trust: 4, instagram: "@insider.in", twitter: null, type: "App+Website" },
          { name: "Luma – Bengaluru", url: "https://luma.com/bengaluru", trust: 4, instagram: null, twitter: null, type: "Website", note: "Tech & community events" },
          { name: "Meetup – Bangalore", url: "https://meetup.com/find/in--bangalore/", trust: 4, instagram: null, twitter: null, type: "Website", note: "Hobby & professional meetups" },
        ]
      },
      {
        id: "events-music",
        label: "Music & Concerts",
        priority: "P1",
        sources: [
          { name: "Bandsintown – Bangalore", url: "https://bandsintown.com/c/bangalore-india", trust: 4, instagram: null, twitter: null, type: "Website", note: "37+ upcoming concerts tracked" },
          { name: "Ticket Fairy – Bengaluru", url: "https://ticketfairy.com/events-in-bengaluru", trust: 3, instagram: null, twitter: null, type: "Website", note: "Raves, EDM, underground" },
          { name: "HasGeek", url: "https://hasgeek.com", trust: 4, instagram: "@hasgeek", twitter: "@hasgeek", type: "Website", note: "Tech + culture events" },
        ]
      },
      {
        id: "events-theatre",
        label: "Theatre & Arts",
        priority: "P2",
        sources: [
          { name: "Ranga Shankara", url: "https://rangashankara.org", trust: 5, instagram: "@rangashankara", twitter: "@RangaShankara", type: "Website", note: "Premier theatre; annual festival" },
          { name: "Bengaluru International Film Festival", url: "https://biffes.org", trust: 5, instagram: "@biffes_official", twitter: "@BIFFes_Official", type: "Website", note: "Annual; Jan-Feb" },
        ]
      },
      {
        id: "events-flea",
        label: "Flea Markets & Pop-Ups",
        priority: "P2",
        sources: [
          { name: "Sunday Soul Sante", url: "https://instagram.com/sundaysoulsante", trust: 4, instagram: "@sundaysoulsante", twitter: null, type: "Instagram", note: "Famous flea + live music + crafts" },
          { name: "Grand Flea Market", url: "https://instagram.com/grandfleamarket.events", trust: 3, instagram: "@grandfleamarket.events", twitter: null, type: "Instagram", note: "23K followers" },
          { name: "Wilderfest Bangalore", url: "https://wilderfest.com", trust: 3, instagram: "@wilderfest", twitter: null, type: "Website", note: "India's largest vegan festival" },
        ]
      }
    ]
  },
  {
    id: "communities",
    label: "👥 Communities & Lifestyle",
    color: "#D97706",
    priority: 5,
    description: "Clubs, hobby groups, and interest communities",
    subcategories: [
      {
        id: "communities-outdoor",
        label: "Outdoor & Adventure",
        priority: "P1",
        sources: [
          { name: "Bangalore Mountaineering Club", url: "https://bmcindia.org", trust: 5, instagram: "@bangaloreMC", twitter: null, type: "Club", note: "Treks + Himalayan expeditions" },
          { name: "BumsOnTheSaddle (Cycling)", url: "https://bumsontthesaddle.com", trust: 4, instagram: "@bumsontthesaddle", twitter: null, type: "Club", note: "Premier cycling community" },
        ]
      },
      {
        id: "communities-tech",
        label: "Tech & Professional",
        priority: "P1",
        sources: [
          { name: "HasGeek Communities", url: "https://hasgeek.com", trust: 5, instagram: "@hasgeek", twitter: "@hasgeek", type: "Website", note: "Developer meetups, conferences" },
          { name: "Nasscom Community – Bangalore", url: "https://nasscom.in", trust: 5, instagram: "@nasscom", twitter: "@nasscom", type: "Website", note: "Tech industry news source" },
        ]
      },
      {
        id: "communities-arts",
        label: "Arts & Creative",
        priority: "P2",
        sources: [
          { name: "Aravani Art Project", url: "https://instagram.com/aravaniartproject", trust: 4, instagram: "@aravaniartproject", twitter: null, type: "Instagram", note: "Trans-inclusive public art" },
          { name: "LBB Bangalore (Arts & Experiences)", url: "https://lbb.in/bangalore", trust: 4, instagram: "@lbb_bangalore", twitter: null, type: "Website+App", note: "Curated local discoveries" },
        ]
      }
    ]
  },
  {
    id: "civic",
    label: "🏛️ Civil Society",
    color: "#1D4ED8",
    priority: 6,
    description: "Government, civic issues, urban affairs, and NGOs",
    subcategories: [
      {
        id: "civic-govt",
        label: "Government & Official",
        priority: "P1",
        sources: [
          { name: "BBMP (Bruhat Bengaluru)", url: "https://bbmp.gov.in", trust: 5, instagram: null, twitter: "@bbmpcomm", type: "Website", note: "Civic infrastructure; TIER 1" },
          { name: "BMRCL (Metro)", url: "https://english.bmrc.co.in", trust: 5, instagram: "@bmrcl_bengaluru", twitter: "@BMRCL_BENGALURU", type: "Website" },
        ]
      },
      {
        id: "civic-ngo",
        label: "Notable NGOs",
        priority: "P2",
        sources: [
          { name: "Akshaya Patra Foundation", url: "https://akshayapatra.org", trust: 5, instagram: "@akshayapatrafoundation", twitter: "@AkshayaPatra", type: "Website" },
          { name: "The/Nudge Institute", url: "https://thenudge.org", trust: 5, instagram: "@thenudgeinstitute", twitter: "@TheNudge_", type: "Website", note: "Poverty-free India; policy-level" },
          { name: "Hasiru Dala (Waste Pickers)", url: "https://hasirudala.in", trust: 5, instagram: "@hasirudala", twitter: "@hasirudala", type: "Website", note: "Waste management innovation" },
        ]
      }
    ]
  }
];

const PRIORITY_COLORS = { "P1": "#16a34a", "P2": "#d97706", "P3": "#dc2626" };
const TRUST_LABELS = ["", "Low", "Low-Med", "Moderate", "Trusted", "Highly Trusted"];

export default function BangaloreResearchHub() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [activeView, setActiveView] = useState("browse");

  const allSources = useMemo(() => {
    const s = [];
    CATEGORIES.forEach(cat => {
      cat.subcategories.forEach(sub => {
        sub.sources.forEach(src => {
          s.push({ ...src, category: cat.label, categoryId: cat.id, categoryColor: cat.color, subcategory: sub.label, subPriority: sub.priority });
        });
      });
    });
    return s;
  }, []);

  const filteredSources = useMemo(() => {
    return allSources.filter(s => {
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.subcategory.toLowerCase().includes(q) || (s.note || "").toLowerCase().includes(q);
      const matchPriority = priorityFilter === "all" || s.subPriority === priorityFilter;
      const matchCat = activeCategory === "all" || s.categoryId === activeCategory;
      return matchSearch && matchPriority && matchCat;
    });
  }, [allSources, searchQuery, priorityFilter, activeCategory]);

  const [checkedItems, setCheckedItems] = useState({});
  const toggleCheck = (name) => setCheckedItems(p => ({ ...p, [name]: !p[name] }));

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#0f0f13", minHeight: "100vh", color: "#e2e8f0" }}>
      <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", padding: "28px 24px 20px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f59e0b", boxShadow: "0 0 10px #f59e0b" }} />
            <span style={{ fontSize: 10, letterSpacing: 3, color: "#94a3b8", textTransform: "uppercase", fontWeight: 600 }}>Bangalore Newsletter</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#f1f5f9" }}>Content Research Hub</h1>
          <p style={{ margin: "6px 0 18px", color: "#64748b", fontSize: 13 }}>
            {allSources.length} curated sources · {CATEGORIES.length} categories · Daily newsletter research
          </p>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {["browse", "checklist"].map(v => (
              <button key={v} onClick={() => setActiveView(v)} style={{ padding: "6px 14px", borderRadius: 6, border: "1px solid", borderColor: activeView === v ? "#3b82f6" : "#334155", background: activeView === v ? "#1d4ed8" : "transparent", color: activeView === v ? "#fff" : "#94a3b8", fontSize: 12, cursor: "pointer", fontWeight: 600, textTransform: "capitalize" }}>
                {v === "browse" ? "🗂 Browse" : "✅ Daily Checklist"}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input placeholder="🔍 Search sources, topics..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} style={{ flex: 1, minWidth: 200, padding: "7px 12px", borderRadius: 8, border: "1px solid #334155", background: "#1e293b", color: "#e2e8f0", fontSize: 13, outline: "none" }} />
            <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} style={{ padding: "7px 12px", borderRadius: 8, border: "1px solid #334155", background: "#1e293b", color: "#e2e8f0", fontSize: 13, cursor: "pointer" }}>
              <option value="all">All Priorities</option>
              <option value="P1">🟢 P1 – Daily</option>
              <option value="P2">🟡 P2 – Weekly</option>
              <option value="P3">🔴 P3 – As Needed</option>
            </select>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 16px", display: "flex", gap: 18 }}>
        <div style={{ width: 210, flexShrink: 0 }}>
          <div style={{ background: "#1e293b", borderRadius: 12, padding: 14, border: "1px solid #334155" }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#64748b", textTransform: "uppercase", fontWeight: 700, marginBottom: 10 }}>Categories</div>
            <button onClick={() => setActiveCategory("all")} style={{ width: "100%", textAlign: "left", padding: "7px 10px", borderRadius: 6, background: activeCategory === "all" ? "#1d4ed8" : "transparent", border: "none", color: activeCategory === "all" ? "#fff" : "#94a3b8", fontSize: 13, cursor: "pointer", marginBottom: 3, fontWeight: activeCategory === "all" ? 600 : 400 }}>
              All Sources ({allSources.length})
            </button>
            {CATEGORIES.map(cat => {
              const count = allSources.filter(s => s.categoryId === cat.id).length;
              return (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{ width: "100%", textAlign: "left", padding: "7px 10px", borderRadius: 6, background: activeCategory === cat.id ? cat.color + "22" : "transparent", border: activeCategory === cat.id ? `1px solid ${cat.color}44` : "1px solid transparent", color: activeCategory === cat.id ? "#f1f5f9" : "#94a3b8", fontSize: 12, cursor: "pointer", marginBottom: 3 }}>
                  <div style={{ fontWeight: 600 }}>{cat.label}</div>
                  <div style={{ fontSize: 10, color: "#64748b", marginTop: 1 }}>{count} sources</div>
                </button>
              );
            })}
          </div>
          <div style={{ background: "#1e293b", borderRadius: 12, padding: 14, border: "1px solid #334155", marginTop: 14 }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#64748b", textTransform: "uppercase", fontWeight: 700, marginBottom: 10 }}>Priority Guide</div>
            {[["P1","Daily check"],["P2","2–3×/week"],["P3","As needed"]].map(([p, label]) => (
              <div key={p} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: PRIORITY_COLORS[p], flexShrink: 0 }} />
                <div style={{ fontSize: 11, color: "#94a3b8" }}><strong style={{ color: "#e2e8f0" }}>{p}</strong> – {label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1 }}>
          {activeView === "checklist" ? (
            <ChecklistView sources={allSources.filter(s => s.subPriority === "P1")} checkedItems={checkedItems} onToggle={toggleCheck} />
          ) : (
            <BrowseView categories={CATEGORIES} filteredSources={filteredSources} activeCategory={activeCategory} searchQuery={searchQuery} priorityFilter={priorityFilter} />
          )}
        </div>
      </div>
    </div>
  );
}

function BrowseView({ categories, filteredSources, activeCategory, searchQuery, priorityFilter }) {
  if (searchQuery || priorityFilter !== "all") {
    return (
      <div>
        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 14 }}>{filteredSources.length} results</div>
        <div style={{ display: "grid", gap: 8 }}>
          {filteredSources.map(src => <SourceCard key={src.name + src.categoryId} source={src} showCategory />)}
        </div>
      </div>
    );
  }
  const displayCategories = activeCategory === "all" ? categories : categories.filter(c => c.id === activeCategory);
  return (
    <div>
      {displayCategories.map(cat => (
        <div key={cat.id} style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <div style={{ width: 4, height: 22, borderRadius: 2, background: cat.color }} />
            <div>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#f1f5f9" }}>{cat.label}</h2>
              <div style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>{cat.description}</div>
            </div>
            <div style={{ marginLeft: "auto", background: cat.color + "22", color: cat.color, fontSize: 11, padding: "2px 10px", borderRadius: 20, fontWeight: 600 }}>Priority {cat.priority}</div>
          </div>
          {cat.subcategories.map(sub => (
            <div key={sub.id} style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8" }}>{sub.label}</span>
                <div style={{ height: 1, flex: 1, background: "#1e293b" }} />
                <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 12, background: PRIORITY_COLORS[sub.priority] + "22", color: PRIORITY_COLORS[sub.priority], fontWeight: 700 }}>{sub.priority}</span>
              </div>
              <div style={{ display: "grid", gap: 7 }}>
                {sub.sources.map(src => <SourceCard key={src.name} source={{ ...src, categoryColor: cat.color }} />)}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function SourceCard({ source, showCategory }) {
  const [expanded, setExpanded] = useState(false);
  const hasSocial = source.instagram || source.twitter;
  return (
    <div onClick={() => setExpanded(!expanded)} style={{ background: "#1e293b", borderRadius: 10, padding: "11px 14px", border: "1px solid #334155", cursor: "pointer", borderLeft: `3px solid ${source.categoryColor || "#3b82f6"}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9" }}>{source.name}</span>
            {source.subPriority && <span style={{ fontSize: 10, padding: "1px 7px", borderRadius: 10, background: PRIORITY_COLORS[source.subPriority] + "22", color: PRIORITY_COLORS[source.subPriority], fontWeight: 700 }}>{source.subPriority}</span>}
            {showCategory && <span style={{ fontSize: 10, color: "#64748b" }}>{source.subcategory}</span>}
            <span style={{ fontSize: 10, color: "#475569", background: "#0f172a", padding: "1px 6px", borderRadius: 6 }}>{source.type}</span>
          </div>
          {!expanded && source.note && <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{source.note}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{ display: "flex", gap: 2 }}>
            {[1,2,3,4,5].map(i => <div key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: i <= source.trust ? "#f59e0b" : "#334155" }} />)}
          </div>
          {hasSocial && <span style={{ fontSize: 10, color: "#3b82f6" }}>📱</span>}
          <span style={{ color: "#475569", fontSize: 11 }}>{expanded ? "▲" : "▼"}</span>
        </div>
      </div>
      {expanded && (
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid #334155", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 8 }}>
          <InfoChip label="URL" value={source.url} isLink />
          <InfoChip label="Trust" value={`${TRUST_LABELS[source.trust]} (${source.trust}/5)`} />
          {source.instagram && <InfoChip label="Instagram" value={source.instagram} />}
          {source.twitter && <InfoChip label="Twitter/X" value={source.twitter} />}
          {source.note && <InfoChip label="Note" value={source.note} span />}
        </div>
      )}
    </div>
  );
}

function InfoChip({ label, value, isLink, span }) {
  return (
    <div style={{ gridColumn: span ? "1 / -1" : "auto" }}>
      <div style={{ fontSize: 10, color: "#64748b", marginBottom: 2, textTransform: "uppercase", letterSpacing: 1, fontWeight: 600 }}>{label}</div>
      {isLink ? <a href={value} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: "#60a5fa", wordBreak: "break-all", textDecoration: "none" }}>{value}</a> : <div style={{ fontSize: 12, color: "#cbd5e1" }}>{value}</div>}
    </div>
  );
}

function ChecklistView({ sources, checkedItems, onToggle }) {
  const done = sources.filter(s => checkedItems[s.name]).length;
  return (
    <div>
      <div style={{ background: "#1e293b", borderRadius: 12, padding: 14, border: "1px solid #334155", marginBottom: 18, display: "flex", alignItems: "center", gap: 14 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#f1f5f9" }}>{done}/{sources.length}</div>
          <div style={{ fontSize: 11, color: "#64748b" }}>checked today</div>
        </div>
        <div style={{ flex: 1, height: 7, background: "#334155", borderRadius: 4, overflow: "hidden" }}>
          <div style={{ width: `${(done / sources.length) * 100}%`, height: "100%", background: "linear-gradient(90deg, #1d4ed8, #7c3aed)", borderRadius: 4, transition: "width 0.3s" }} />
        </div>
        <div style={{ fontSize: 12, color: "#94a3b8" }}>{Math.round((done / sources.length) * 100)}%</div>
      </div>
      <div style={{ fontSize: 12, color: "#64748b", marginBottom: 10 }}>P1 sources — check these every day before writing</div>
      <div style={{ display: "grid", gap: 7 }}>
        {sources.map(src => (
          <div key={src.name} onClick={() => onToggle(src.name)} style={{ background: checkedItems[src.name] ? "#052e16" : "#1e293b", borderRadius: 10, padding: "11px 14px", border: `1px solid ${checkedItems[src.name] ? "#16a34a44" : "#334155"}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${checkedItems[src.name] ? "#16a34a" : "#475569"}`, background: checkedItems[src.name] ? "#16a34a" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 11, color: "#fff" }}>
              {checkedItems[src.name] ? "✓" : ""}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: checkedItems[src.name] ? "#86efac" : "#f1f5f9", textDecoration: checkedItems[src.name] ? "line-through" : "none" }}>{src.name}</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>{src.subcategory} · {src.type}</div>
            </div>
            {src.url && <a href={src.url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ fontSize: 11, color: "#3b82f6", textDecoration: "none", padding: "3px 8px", background: "#1e3a5f", borderRadius: 6 }}>Open →</a>}
          </div>
        ))}
      </div>
    </div>
  );
}