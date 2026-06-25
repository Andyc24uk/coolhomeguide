export type Section = {
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
  recommendation?: string;
  goodFor?: string[];
  notGoodFor?: string[];
  productIds?: string[];
};

export type Article = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  lastUpdated: string;
  related: string[];
  sections: Section[];
  faqs: { question: string; answer: string }[];
};

export const articles: Article[] = [
  {
    slug: "start-here-cooling-options",
    title: "Cooling Options for European Homes: Start Here",
    metaDescription: "Choose between portable AC, fans, shading, split AC, heat pumps, and low-cost cooling fixes for UK and European homes.",
    h1: "Start here: choose the right cooling option for your home",
    intro: [
      "European homes were often built to hold onto warmth, not dump heat quickly after three hot days. The right answer depends on whether you rent, own, can alter windows, and need relief this week or a long-term system.",
      "Use this guide as a calm first pass. You do not need to become an HVAC expert before making your bedroom bearable tonight.",
    ],
    lastUpdated: "2026-06-25",
    related: ["best-portable-air-conditioners-uk-europe", "cooling-options-for-renters", "low-cost-ways-to-keep-home-cool"],
    sections: [
      {
        id: "fastest",
        title: "If you need relief this week",
        body: ["A portable air conditioner is usually the fastest real cooling option. It is not elegant, cheap, or silent, but it can lower the temperature in one closed room when fans are only pushing warm air around."],
        recommendation: "Buy the smallest portable AC that honestly matches the room size, add a proper window sealing kit, and cool one room well instead of trying to cool a whole flat badly.",
        productIds: ["portable-ac", "window-seal"],
      },
      {
        id: "renters",
        title: "If you rent",
        body: ["Focus on changes you can reverse: portable AC, window seals, blackout curtains, reflective film that your tenancy allows, and smarter night ventilation. Ask before drilling, mounting outdoor units, or changing glass."],
        goodFor: ["top-floor flats", "short tenancies", "people who cannot get landlord approval"],
        notGoodFor: ["whole-home cooling", "silent bedrooms", "open-plan spaces with many sunny windows"],
      },
      {
        id: "owners",
        title: "If you own and want a proper system",
        body: ["A split air conditioner or air-to-air heat pump is the serious upgrade. It costs more upfront, but the indoor unit is quieter, the cooling is steadier, and efficiency is usually far better than a portable unit."],
        recommendation: "If summers are now affecting sleep or work every year, start collecting installation quotes before the first heatwave rush.",
        productIds: ["mini-split"],
      },
      {
        id: "low-cost",
        title: "If your budget is tight",
        body: ["Block sun before it enters, ventilate when outdoor air is cooler, reduce indoor heat sources, and use fans directly on people rather than empty rooms. These steps will not perform miracles in a heatwave, but they often decide whether a room is uncomfortable or unusable."],
        productIds: ["powerful-fan", "blackout-blinds", "window-film"],
      },
    ],
    faqs: [
      { question: "What is the fastest way to cool one room?", answer: "A correctly sized portable AC with a sealed exhaust window is usually the fastest non-installed option." },
      { question: "Are fans enough in a European heatwave?", answer: "Fans help comfort, especially at night, but they do not lower air temperature. During very hot nights they may be insufficient on their own." },
      { question: "Should I buy portable AC or install split AC?", answer: "Choose portable AC for quick, reversible cooling. Choose split AC or an air-to-air heat pump if you own the home and want quiet, efficient cooling every summer." },
    ],
  },
  {
    slug: "best-portable-air-conditioners-uk-europe",
    title: "Best Portable Air Conditioners for UK and European Heatwaves",
    metaDescription: "How to choose a portable air conditioner for UK and European heatwaves, including room sizing, window sealing, noise, and setup.",
    h1: "Best portable air conditioners for UK and European heatwaves",
    intro: [
      "If you are lying awake in a top-floor flat at 1 a.m., a portable AC may be the only realistic short-term fix. It is not elegant, cheap, or silent, but it can work.",
      "The mistake is buying on headline power alone and ignoring the window. A portable AC is only as good as its exhaust setup.",
    ],
    lastUpdated: "2026-06-25",
    related: ["portable-ac-vs-split-ac", "how-to-cool-bedroom-loft-room", "cooling-options-for-renters"],
    sections: [
      {
        id: "what-matters",
        title: "What matters most",
        body: ["Look for enough cooling capacity for the room, a sleep mode you can tolerate, a washable filter, a window kit that fits European window styles, and clear drainage instructions. For bedrooms, noise matters as much as power."],
        bullets: ["Prioritise one room, not the whole home.", "Check whether your windows open inward, outward, slide, or tilt.", "Expect warm exhaust hoses to reduce efficiency unless kept short and sealed."],
      },
      {
        id: "recommendations",
        title: "Product areas to check later",
        body: ["These cards mark where future product picks can go once current models, retailers, warranty terms, and delivery availability have been checked."],
        recommendation: "Affiliate disclosure: this section is prepared for future affiliate links. Current buttons are placeholders and do not point to live retailer offers.",
        productIds: ["portable-ac", "dual-hose-ac", "window-seal"],
      },
      {
        id: "good-not-good",
        title: "Who portable AC is good for",
        body: ["Portable AC makes sense when installation is impossible, the heat is concentrated in one room, or you need cooling before installers are available."],
        goodFor: ["renters", "bedrooms", "home offices", "short but intense heatwaves"],
        notGoodFor: ["quiet whole-home cooling", "rooms without usable windows", "people expecting split-AC performance"],
      },
      {
        id: "setup",
        title: "Setup tips that make a real difference",
        body: ["Close the door, seal the window, keep the hose short, block direct sun, and start cooling before the room is already overheated. A portable AC has limited power; do not make it fight preventable heat gain."],
      },
    ],
    faqs: [
      { question: "Do portable air conditioners need a window?", answer: "Yes. They remove heat through an exhaust hose, usually through a window, balcony door, or wall vent." },
      { question: "Are dual-hose portable ACs better?", answer: "Often yes, especially in larger or hotter rooms, because they reduce the pressure problems of single-hose units." },
      { question: "Can I use portable AC in a bedroom?", answer: "Yes, but check noise ratings and use a timer or sleep mode. Many people cool the room before sleep, then run it intermittently." },
    ],
  },
  {
    slug: "portable-ac-vs-split-ac",
    title: "Portable AC vs Split AC: Which Makes Sense?",
    metaDescription: "Compare portable AC and split AC for European homes, including noise, installation, efficiency, running costs, and renter constraints.",
    h1: "Portable AC vs split AC: which makes sense?",
    intro: ["Portable AC solves a different problem from split AC. One is a quick appliance you can buy this week. The other is a home improvement project that can quietly change every summer after that."],
    lastUpdated: "2026-06-25",
    related: ["best-portable-air-conditioners-uk-europe", "installation-guide-ac", "heat-pumps-vs-air-conditioners-europe"],
    sections: [
      {
        id: "short-version",
        title: "The short version",
        body: ["Choose portable AC if you rent, need relief quickly, or only need one room cooled occasionally. Choose split AC if you own the home, can place an outdoor unit, and want quieter, more efficient cooling."],
        recommendation: "If heat is now a yearly sleep or health problem, do not treat portable AC as the final answer unless installation is genuinely off the table.",
      },
      {
        id: "cost",
        title: "Cost and running efficiency",
        body: ["Portable units are cheaper to buy but less efficient. Split systems cost more to install, yet usually use less electricity for the same cooling and feel more comfortable because the noisy compressor sits outside."],
        productIds: ["portable-ac", "mini-split"],
      },
      {
        id: "noise",
        title: "Noise and comfort",
        body: ["A portable AC has the compressor in the room. Even good units are noticeable at night. A split system has an indoor fan unit and an outdoor compressor, so bedrooms and work rooms are usually much calmer."],
      },
      {
        id: "permission",
        title: "Permission and building constraints",
        body: ["Flats, listed buildings, conservation areas, and leasehold properties can complicate split AC. Outdoor unit placement, condensate drainage, noise rules, and visual impact all matter before you book an installer."],
      },
    ],
    faqs: [
      { question: "Is split AC always better than portable AC?", answer: "For performance and comfort, usually. For speed, reversibility, and renter-friendliness, portable AC often wins." },
      { question: "Can renters install split AC?", answer: "Usually only with explicit landlord and building permission, and many renters choose portable AC instead." },
      { question: "Is portable AC cheaper to run?", answer: "No. It is cheaper to buy, but split systems are generally more efficient for regular use." },
    ],
  },
  {
    slug: "cooling-options-for-renters",
    title: "Best Cooling Options for Renters",
    metaDescription: "Renter-friendly cooling options for flats, bedrooms, and older European homes, with reversible fixes that avoid permanent installation.",
    h1: "Best cooling options for renters",
    intro: ["Renters need cooling that works without risking a deposit. The goal is reversible, practical, and honest: cool one room well, block the worst sun, and avoid changes you cannot undo."],
    lastUpdated: "2026-06-25",
    related: ["best-portable-air-conditioners-uk-europe", "low-cost-ways-to-keep-home-cool", "how-to-cool-bedroom-loft-room"],
    sections: [
      {
        id: "best-options",
        title: "The most renter-friendly options",
        body: ["Portable AC, fans, blackout curtains, removable window film, and temporary window seals are the usual shortlist. A dehumidifier can also help in damp, sticky homes, though it is not an air conditioner."],
        productIds: ["portable-ac", "powerful-fan", "blackout-blinds", "window-film", "dehumidifier"],
      },
      {
        id: "ask-first",
        title: "What to ask your landlord",
        body: ["Ask before drilling into walls, changing windows, installing external shading, or placing outdoor equipment. Keep the question specific and written. A vague conversation is less useful than a clear email with what you want to install and how it will be removed."],
      },
      {
        id: "flat-tactics",
        title: "Flat and apartment tactics",
        body: ["If you have only one usable window, plan around it. Seal the AC hose carefully, close internal doors, and avoid cooking or running appliances in the hottest part of the day. In shared flats, agree which room becomes the cool room during heatwaves."],
        recommendation: "A single cool bedroom is a valid win. Trying to cool a whole rental flat with one portable unit usually disappoints.",
      },
      {
        id: "good-not-good",
        title: "Good for / not good for",
        body: ["Renter-friendly cooling is about compromise."],
        goodFor: ["short leases", "deposit protection", "quick setup", "one-room cooling"],
        notGoodFor: ["silent operation", "whole-home cooling", "major south-facing glass without shading"],
      },
    ],
    faqs: [
      { question: "Can a landlord stop me using portable AC?", answer: "Rules vary, but portable AC normally requires no permanent change. Check tenancy terms, building rules, and safe electrical use." },
      { question: "What cooling can I use without drilling?", answer: "Portable AC, freestanding fans, tension-fit blinds, some curtains, temporary seals, and removable films can often work without drilling." },
      { question: "Is reflective film renter-friendly?", answer: "Sometimes. Choose removable film and check lease rules, especially if the building has appearance restrictions." },
    ],
  },
  {
    slug: "how-to-cool-bedroom-loft-room",
    title: "How to Cool a Bedroom or Loft Room",
    metaDescription: "Cool overheated bedrooms and loft rooms with better shading, night ventilation, fan placement, and realistic portable AC use.",
    h1: "How to cool a bedroom or loft room",
    intro: ["Bedrooms and loft rooms are where heat becomes personal. You can put up with a warm kitchen. It is much harder to function after three nights of shallow sleep."],
    lastUpdated: "2026-06-25",
    related: ["best-portable-air-conditioners-uk-europe", "low-cost-ways-to-keep-home-cool", "portable-ac-vs-split-ac"],
    sections: [
      {
        id: "daytime",
        title: "Stop the room heating up during the day",
        body: ["Close blinds before direct sun hits the glass, keep doors shut if nearby rooms are hotter, and reduce electronics. In loft rooms, roof windows and poor insulation can turn the room into a heat store."],
        productIds: ["blackout-blinds", "window-film"],
      },
      {
        id: "night",
        title: "Use cooler night air properly",
        body: ["Open windows only when outdoor air is cooler than indoor air. Use a fan to move air across the room or exhaust warm air out of a window. Close everything again in the morning before the sun restarts the cycle."],
        productIds: ["powerful-fan"],
      },
      {
        id: "ac",
        title: "When to use portable AC",
        body: ["If sleep is the priority, a portable AC can be worth it for the bedroom alone. Start cooling before bedtime, seal the hose properly, and accept that the unit may be too loud for continuous overnight use."],
        recommendation: "For many bedrooms, pre-cooling from evening until bedtime is more tolerable than running the compressor next to your head all night.",
        productIds: ["portable-ac", "window-seal"],
      },
      {
        id: "loft",
        title: "Loft rooms need extra realism",
        body: ["A loft room with sun-exposed roof surfaces can overwhelm small cooling fixes. If you own the home, insulation, external shading, or a split system may be the long-term answer."],
      },
    ],
    faqs: [
      { question: "Why is my loft room so hot?", answer: "Loft rooms collect heat through the roof and often have less thermal mass or shading than lower rooms." },
      { question: "Will a fan cool my bedroom?", answer: "A fan cools your body by moving air, but it does not reduce air temperature." },
      { question: "Should I leave windows open all day?", answer: "Usually no during heatwaves. Open when outside air is cooler; close and shade when outside air is hotter." },
    ],
  },
  {
    slug: "air-conditioning-uk-homes-worth-it",
    title: "Air Conditioning in UK Homes: Is It Worth It?",
    metaDescription: "Decide whether air conditioning is worth installing in a UK home, from hot bedrooms and remote work to permissions and running costs.",
    h1: "Air conditioning in UK homes: is it worth it?",
    intro: ["For years, UK air conditioning sounded unnecessary to many people. That is changing. The question is not whether every home needs AC, but whether your specific home now overheats often enough to justify a proper system."],
    lastUpdated: "2026-06-25",
    related: ["installation-guide-ac", "portable-ac-vs-split-ac", "heat-pumps-vs-air-conditioners-europe"],
    sections: [
      {
        id: "worth-it",
        title: "When AC is worth considering",
        body: ["AC becomes easier to justify when heat affects sleep, remote work, health, children, pets, or top-floor rooms every summer. It is also more compelling if you can combine cooling with efficient heating from an air-to-air heat pump."],
        recommendation: "Track indoor temperatures during a heatwave. Three or four evenings above comfortable sleeping temperature can make the decision less abstract.",
      },
      {
        id: "portable-vs-installed",
        title: "Portable now, permanent later",
        body: ["A portable unit can get you through the next heatwave while you learn which rooms matter most. If you use it heavily, that is useful evidence for installing a quieter, more efficient system later."],
        productIds: ["portable-ac", "mini-split"],
      },
      {
        id: "planning",
        title: "Planning, permission, and neighbours",
        body: ["Many domestic installations do not require formal planning permission, but that is not universal. Flats, conservation areas, listed buildings, leaseholds, and outdoor unit noise can all change the answer. Check before buying equipment."],
      },
      {
        id: "costs",
        title: "Costs to think about",
        body: ["Consider equipment, installation, electrical work, servicing, running cost, and whether the system can heat as well as cool. The cheapest quote is not always the best if outdoor placement or condensate drainage is poorly planned."],
      },
    ],
    faqs: [
      { question: "Do UK homes need air conditioning?", answer: "Some do, especially overheated flats, loft rooms, and homes where sleep or health is affected during heatwaves." },
      { question: "Is AC expensive to run in the UK?", answer: "It depends on system efficiency, electricity prices, room size, insulation, and use. Split systems are usually more efficient than portable units." },
      { question: "Can AC add value to a home?", answer: "It may improve comfort and appeal in overheated homes, but value depends on local expectations, installation quality, and running costs." },
    ],
  },
  {
    slug: "heat-pumps-vs-air-conditioners-europe",
    title: "Heat Pumps vs Air Conditioners: What Europeans Should Know",
    metaDescription: "Understand heat pumps, air conditioners, air-to-air systems, cooling, heating, and the constraints of European homes.",
    h1: "Heat pumps vs air conditioners: what Europeans should know",
    intro: ["The wording is confusing because many air conditioners are heat pumps, and many heat pumps can cool. The useful question is what type of system fits your home, climate, and budget."],
    lastUpdated: "2026-06-25",
    related: ["air-conditioning-uk-homes-worth-it", "installation-guide-ac", "portable-ac-vs-split-ac"],
    sections: [
      {
        id: "plain-english",
        title: "The plain-English difference",
        body: ["An air conditioner moves heat from indoors to outdoors. A reversible heat pump can move heat both ways, providing cooling in summer and heating in cooler months. Air-to-air heat pumps are often similar to mini-split AC systems."],
      },
      {
        id: "air-to-air",
        title: "Air-to-air heat pumps",
        body: ["Air-to-air systems use indoor wall units and an outdoor unit. They can be excellent for cooling specific rooms and providing efficient heating, especially in shoulder seasons or homes without central cooling."],
        productIds: ["mini-split"],
      },
      {
        id: "not-the-same",
        title: "Not the same as whole-home wet heat pumps",
        body: ["Air-to-water heat pumps connect to radiators or underfloor heating and are usually discussed as boiler replacements. They are a different project from adding cooling to a bedroom or living room."],
      },
      {
        id: "decision",
        title: "How to decide",
        body: ["If your main issue is hot rooms, compare air-to-air systems and split AC. If you are replacing a boiler, the decision is broader and should include insulation, emitters, hot water, grants, and installer design quality."],
      },
    ],
    faqs: [
      { question: "Is a heat pump the same as an air conditioner?", answer: "Many cooling systems are heat pumps, but the phrase can also refer to heating-focused systems. The type matters." },
      { question: "Can a heat pump cool a European home?", answer: "Air-to-air systems commonly can. Air-to-water systems may need suitable emitters and design to provide cooling." },
      { question: "Is a mini-split a heat pump?", answer: "Many mini-splits are reversible air-to-air heat pumps, providing both heating and cooling." },
    ],
  },
  {
    slug: "low-cost-ways-to-keep-home-cool",
    title: "Low-Cost Ways to Keep a Home Cool",
    metaDescription: "Affordable ways to keep European homes cooler during heatwaves, from early shading and night ventilation to fans and appliance habits.",
    h1: "Low-cost ways to keep a home cool",
    intro: ["Low-cost cooling is about timing and prevention. Once masonry, floors, and furniture are hot, a fan has a much harder job. Start before the room feels unbearable."],
    lastUpdated: "2026-06-25",
    related: ["cooling-options-for-renters", "how-to-cool-bedroom-loft-room", "start-here-cooling-options"],
    sections: [
      {
        id: "shade",
        title: "Block sun before it comes through glass",
        body: ["External shading works best, but renters and flat dwellers often have to work inside. Blackout curtains, thermal blinds, and reflective film can reduce heat gain, especially on south- and west-facing windows."],
        productIds: ["blackout-blinds", "window-film"],
      },
      {
        id: "ventilate",
        title: "Ventilate at the right time",
        body: ["Open windows when outdoor air is cooler than indoor air, usually late evening, overnight, and early morning. Close windows and blinds before outdoor heat returns."],
      },
      {
        id: "fans",
        title: "Use fans where bodies are, not empty rooms",
        body: ["Fans help people feel cooler through air movement. Aim airflow across your body, use a fan near a cooler window at night, and turn fans off in empty rooms unless they are moving cooler air into the home."],
        productIds: ["powerful-fan"],
      },
      {
        id: "indoor-heat",
        title: "Reduce indoor heat sources",
        body: ["Avoid oven cooking during peak heat, run dishwashers and laundry later, switch off unused electronics, and use LED lighting. These are small moves, but in a flat with poor ventilation they add up."],
      },
    ],
    faqs: [
      { question: "Do blackout curtains really help with heat?", answer: "Yes, especially if closed before direct sun hits the window. External shading is better, but curtains can still reduce heat gain." },
      { question: "Should I put ice in front of a fan?", answer: "It can give a small local cooling effect, but it is not a substitute for AC and can add moisture indoors." },
      { question: "What is the cheapest meaningful cooling upgrade?", answer: "For sunny rooms, shading is often the best first spend. For night comfort, a good fan can be the best low-cost tool." },
    ],
  },
  {
    slug: "installation-guide-ac",
    title: "AC Installation Guide: What to Know Before Getting Quotes",
    metaDescription: "What UK and European homeowners should check before getting air conditioning, mini-split, or air-to-air heat pump installation quotes.",
    h1: "Installation guide: what to know before getting AC installed",
    intro: ["Good installation is not just hanging a box on the wall. The outdoor unit, pipe route, drainage, electrics, noise, and room sizing all affect whether the system feels like a relief or a regret."],
    lastUpdated: "2026-06-25",
    related: ["air-conditioning-uk-homes-worth-it", "heat-pumps-vs-air-conditioners-europe", "portable-ac-vs-split-ac"],
    sections: [
      {
        id: "before-quotes",
        title: "Before you ask for quotes",
        body: ["List the rooms that overheat, note window orientation, measure rough room sizes, and decide whether you want cooling only or heating as well. Photos of possible indoor and outdoor unit locations make initial conversations easier."],
      },
      {
        id: "questions",
        title: "Questions to ask installers",
        body: ["Ask how they size the system, where condensate will drain, how noisy the outdoor unit is, what electrical work is included, what maintenance is needed, and whether permissions may apply to your property."],
        bullets: ["Is the quote for one room or multiple rooms?", "Where will pipework run?", "What happens if the condensate pump fails?", "Who handles commissioning and warranty paperwork?"],
      },
      {
        id: "quote-matching",
        title: "Future quote matching",
        body: ["This site may later offer installation quote matching. For now, treat this as a preparation checklist so you can compare installers on more than price."],
        recommendation: "Installation quote matching coming later.",
        productIds: ["mini-split"],
      },
      {
        id: "red-flags",
        title: "Red flags",
        body: ["Be cautious with quotes that skip room sizing, ignore outdoor unit noise, cannot explain drainage, or push a single solution before understanding the building. European homes vary too much for lazy assumptions."],
      },
    ],
    faqs: [
      { question: "How many AC quotes should I get?", answer: "Two or three quotes can help you compare sizing, placement, and assumptions, not just price." },
      { question: "Do I need planning permission for home AC?", answer: "Sometimes. Property type, location, outdoor unit placement, noise, and local rules all matter." },
      { question: "Can one outdoor unit cool several rooms?", answer: "Multi-split systems can, but design and pipe routes become more important." },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
