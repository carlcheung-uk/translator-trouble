import { actionLabel, routeLabel } from "../game/routing";
import type {
  ActionId,
  CallTemplate,
  Keyword,
  KeywordIcon,
  LevelId,
  Role,
  RouteId,
  Segment,
} from "../game/types";

/**
 * All spoken lines live in this file so they can be corrected in one place.
 * Cantonese is written colloquial Traditional. Mandarin is Simplified.
 * Jyutping uses tone numbers. Pinyin uses tone marks.
 */

const ALL: LevelId[] = ["quiet-monday", "peak-season", "cny-rush"];
const BUSY: LevelId[] = ["peak-season", "cny-rush"];
const RUSH: LevelId[] = ["cny-rush"];

function kw(text: string, romanisation: string, meaning: string, icon: KeywordIcon): Keyword {
  return { text, romanisation, meaning, icon };
}

function en(text: string): Segment {
  return { lang: "en", text, english: text };
}

function yue(text: string, romanisation: string, english: string): Segment {
  return { lang: "yue", text, romanisation, english };
}

function cmn(text: string, romanisation: string, english: string): Segment {
  return { lang: "cmn", text, romanisation, english };
}

function hint(route: RouteId, action: ActionId, lead: string): string {
  return `${lead} Send them to ${routeLabel(route)}. ${actionLabel(action)}.`;
}

interface Draft {
  id: string;
  caller: string;
  role: Role;
  levels: LevelId[];
  garbled?: boolean;
  mood?: number;
  route: RouteId;
  action: ActionId;
  lead: string;
  keywords?: Keyword[];
  segments: Segment[];
}

function c(draft: Draft): CallTemplate {
  return {
    id: draft.id,
    caller: draft.caller,
    role: draft.role,
    levels: draft.levels,
    garbled: draft.garbled ?? false,
    startMood: draft.mood ?? 32,
    route: draft.route,
    action: draft.action,
    hint: hint(draft.route, draft.action, draft.lead),
    keywords: draft.keywords ?? [],
    segments: draft.segments,
  };
}

export const CALLS: readonly CallTemplate[] = [
  c({
    id: "en-pavel-bay1",
    caller: "Pavel Nowak",
    role: "driver",
    levels: ALL,
    mood: 30,
    route: "bay1",
    action: "none",
    lead: "Outbound dry goods are booked and the driver is already at the gate.",
    keywords: [
      kw("dry goods", "dry goods", "not chilled", "box"),
      kw("Loading Bay 1", "Loading Bay 1", "outbound dry door", "bay"),
    ],
    segments: [
      en("Control, Pavel in the blue Actros. Outbound dry goods, booking SF-441. They told me Loading Bay 1. I'm at the gate, not sightseeing."),
    ],
  }),
  c({
    id: "en-amina-bay2",
    caller: "Amina Shah",
    role: "driver",
    levels: ALL,
    mood: 44,
    route: "bay2",
    action: "none",
    lead: "A chilled load is warming up and needs the chilled door.",
    keywords: [
      kw("yogurt", "yogurt", "chilled food", "box"),
      kw("Loading Bay 2", "Loading Bay 2", "chilled door", "bay"),
    ],
    segments: [
      en("Amina, chilled round. The yogurt pallets are warming up and plotting. I need Loading Bay 2 before they stage a coup."),
    ],
  }),
  c({
    id: "en-jordan-bay3",
    caller: "Jordan Hale",
    role: "customer",
    levels: ALL,
    mood: 22,
    route: "bay3",
    action: "none",
    lead: "A customer is collecting their own order.",
    keywords: [
      kw("collecting", "collecting", "customer pickup", "person"),
      kw("Loading Bay 3", "Loading Bay 3", "pickup door", "bay"),
    ],
    segments: [
      en("Hi, Jordan at the gate in a white van, collecting the Petal Crate order myself. Reception said customer pickups are Loading Bay 3."),
    ],
  }),
  c({
    id: "en-tom-bay4",
    caller: "Tom Okonkwo",
    role: "driver",
    levels: ALL,
    mood: 36,
    route: "bay4",
    action: "none",
    lead: "An oversized piece only fits a tail-lift door.",
    keywords: [
      kw("tail lift", "tail lift", "lift at the back of the lorry", "bay"),
      kw("Loading Bay 4", "Loading Bay 4", "oversized door", "bay"),
    ],
    segments: [
      en("Tom here. I've got a machine the size of a piano and a tail lift that is doing all the work. Normal doors won't take it. Loading Bay 4, please."),
    ],
  }),
  c({
    id: "en-linda-in",
    caller: "Linda Voss",
    role: "supplier",
    levels: ALL,
    mood: 28,
    route: "goods-in",
    action: "none",
    lead: "A supplier is delivering new stock into the warehouse.",
    keywords: [
      kw("inbound", "inbound", "goods coming in", "box"),
      kw("Goods-In", "Goods-In", "inbound desk", "depot"),
    ],
    segments: [
      en("Linda from Petal Crate. We're delivering inbound cartons into the warehouse, not collecting. Point me at Goods-In, and please don't make me reverse into an outbound door."),
    ],
  }),
  c({
    id: "en-samir-returns",
    caller: "Samir Adeyemi",
    role: "customer",
    levels: ALL,
    mood: 58,
    route: "returns",
    action: "none",
    lead: "A customer is bringing a wrong order back.",
    keywords: [
      kw("dog food", "dog food", "the wrong goods", "box"),
      kw("Returns", "Returns", "send-backs", "returns"),
    ],
    segments: [
      en("Samir. You delivered dog food. I ordered desk lamps. The dog is thrilled and I am at the gate with the evidence. Returns, before this becomes a lifestyle."),
    ],
  }),
  c({
    id: "en-ravi-accounts",
    caller: "Ravi Raman",
    role: "customer",
    levels: ALL,
    mood: 50,
    route: "accounts",
    action: "none",
    lead: "An invoice does not match what was signed for.",
    keywords: [
      kw("invoice", "invoice", "the bill", "money"),
      kw("Accounts", "Accounts", "money desk", "money"),
    ],
    segments: [
      en("Ravi, about the invoice that thinks we received forty pallets. We signed for fourteen. I need Accounts to reconcile it. I don't pay for imaginary goods."),
    ],
  }),
  c({
    id: "en-nia-cs",
    caller: "Nia Brooks",
    role: "customer",
    levels: ALL,
    mood: 40,
    route: "customer-service",
    action: "none",
    lead: "A customer is chasing a tracking number from off site.",
    keywords: [
      kw("Waybill", "waybill", "tracking document", "box"),
      kw("order", "order", "the customer's job", "person"),
    ],
    segments: [
      en("Customer service? Nia. Waybill SF-902 has said 'with driver' since Tuesday. Tuesday was a long time ago. Where is my order? I'm not at the yard."),
    ],
  }),
  c({
    id: "en-chris-emerg",
    caller: "Chris Bell",
    role: "driver",
    levels: ALL,
    mood: 72,
    route: "emergency",
    action: "none",
    lead: "A lorry on the ring road cannot move. This is a breakdown.",
    keywords: [
      kw("brake", "brake", "stopping system", "emergency"),
      kw("breakdown", "breakdown", "roadside rescue", "emergency"),
    ],
    segments: [
      en("Chris on the ring road. The brake warning light is a Christmas tree and the lorry has invented a new noise. I am not moving. Emergency breakdown, not a door."),
    ],
  }),
  c({
    id: "en-olu-delay",
    caller: "Olu Adebanjo",
    role: "driver",
    levels: ALL,
    mood: 38,
    route: "bay1",
    action: "delay",
    lead: "Dry outbound is late and wants the booking pushed back.",
    keywords: [
      kw("dry goods", "dry goods", "not chilled", "box"),
      kw("Loading Bay 1", "Loading Bay 1", "outbound dry door", "bay"),
      kw("delay", "delay", "push the time back", "clock"),
    ],
    segments: [
      en("Olu. Outbound dry goods for Loading Bay 1, but the motorway has personally insulted me. I'll miss the slot by twenty minutes. Please delay the booking."),
    ],
  }),
  c({
    id: "en-freya-reroute",
    caller: "Freya Moss",
    role: "driver",
    levels: ALL,
    mood: 46,
    route: "bay2",
    action: "reroute",
    lead: "The chilled load should leave this yard for another depot.",
    keywords: [
      kw("chilled", "chilled", "cold goods", "box"),
      kw("Loading Bay 2", "Loading Bay 2", "chilled door", "bay"),
      kw("North Glass Depot", "North Glass Depot", "the other depot", "depot"),
    ],
    segments: [
      en("Freya. This chilled load was booked for Loading Bay 2 at Wren Yard, but the note now says North Glass Depot. Reroute it. Don't dock me here."),
    ],
  }),
  c({
    id: "en-idris-damage",
    caller: "Idris Pell",
    role: "supplier",
    levels: ALL,
    mood: 48,
    route: "goods-in",
    action: "flag",
    lead: "Inbound cartons are crushed and must be marked damaged.",
    keywords: [
      kw("inbound", "inbound", "goods coming in", "box"),
      kw("damaged", "damaged", "not fit for stock", "damage"),
      kw("Goods-In", "Goods-In", "inbound desk", "depot"),
    ],
    segments: [
      en("Idris, inbound noodles for Goods-In. A forklift has kissed half the cartons and they are concave. Flag them damaged before anyone pretends they're fine."),
    ],
  }),
  c({
    id: "en-priya-address",
    caller: "Priya Shah",
    role: "customer",
    levels: ALL,
    mood: 52,
    route: "customer-service",
    action: "none",
    lead: "The delivery address is wrong. This is a customer-service fix, not a door.",
    keywords: [
      kw("address", "address", "where it should go", "person"),
      kw("customer service", "customer service", "the help desk", "person"),
    ],
    segments: [
      en("Priya, customer service. The delivery address is a duck pond. Your driver is circling it. Please change the address. This is not a door problem."),
    ],
  }),
  c({
    id: "en-leah-returns",
    caller: "Leah Okoye",
    role: "customer",
    levels: ALL,
    mood: 42,
    route: "returns",
    action: "flag",
    lead: "A customer is returning smashed cups, and the damage needs a flag.",
    keywords: [
      kw("returning", "returning", "send-back", "returns"),
      kw("smashed", "smashed", "broken", "damage"),
      kw("Returns", "Returns", "send-backs", "returns"),
    ],
    segments: [
      en("Leah at the gate. I'm returning a box of cups and every one of them is smashed. Returns, and please flag the damage so it doesn't quietly become stock."),
    ],
  }),
  c({
    id: "en-hassan-delay",
    caller: "Hassan El-Sayed",
    role: "driver",
    levels: ALL,
    mood: 45,
    route: "bay4",
    action: "delay",
    lead: "The oversized door is right, but the slot has to wait for a repair.",
    keywords: [
      kw("tail lift", "tail lift", "lift at the back of the lorry", "bay"),
      kw("Loading Bay 4", "Loading Bay 4", "oversized door", "bay"),
      kw("delay", "delay", "push the time back", "clock"),
    ],
    segments: [
      en("Hassan. Oversized crate for Loading Bay 4, but the tail lift just quit halfway. Can you delay the slot until it's repaired? I can't load this on a normal door."),
    ],
  }),
  c({
    id: "en-ned-static",
    caller: "Ned Carr",
    role: "driver",
    levels: BUSY,
    garbled: true,
    mood: 66,
    route: "emergency",
    action: "none",
    lead: "The line is bad, but this is a tyre on the ring road, not a door.",
    keywords: [
      kw("tyre", "tyre", "blown wheel", "emergency"),
      kw("breakdown", "breakdown", "roadside rescue", "emergency"),
    ],
    segments: [
      en("Ned... kssh... ring road... kssh... the tyre's gone, I'm stuck in the slow lane. Don't... kssh... send a door. Need breakdown... kssh."),
    ],
  }),
  c({
    id: "yue-keung-bay1",
    caller: "Ah Keung",
    role: "driver",
    levels: ALL,
    mood: 30,
    route: "bay1",
    action: "none",
    lead: "Dry goods going out, and the booking names the dry door.",
    keywords: [
      kw("一號月台", "jat1 hou6 jyut6 toi4", "Bay 1", "bay"),
      kw("乾貨", "gon1 fo3", "dry goods", "box"),
      kw("出貨", "ceot1 fo3", "outbound", "box"),
    ],
    segments: [
      yue(
        "唔該，我係阿強，藍色貨車。乾貨出貨，預約喺一號月台，我而家喺閘口排隊。",
        "m4 goi1, ngo5 hai6 aa3 koeng4, laam4 sik1 fo3 ce1. gon1 fo3 ceot1 fo3, jyu6 joek3 hai2 jat1 hou6 jyut6 toi4, ngo5 ji4 gaa1 hai2 zaap6 hau2 paai4 deoi6.",
        "Excuse me, I'm Ah Keung in the blue lorry. Dry goods going out, the booking is at Bay 1, and I'm queueing at the gate.",
      ),
    ],
  }),
  c({
    id: "yue-mui-bay2",
    caller: "Ah Mui",
    role: "driver",
    levels: ALL,
    mood: 48,
    route: "bay2",
    action: "none",
    lead: "A fridge truck needs the chilled door before the yogurt melts.",
    keywords: [
      kw("二號月台", "ji6 hou6 jyut6 toi4", "Bay 2", "bay"),
      kw("雪櫃", "syut3 gwai6", "fridge", "box"),
      kw("乳酪", "jyu5 lok6", "yogurt", "box"),
      kw("冷貨", "laang5 fo3", "chilled goods", "box"),
    ],
    segments: [
      yue(
        "喂，雪櫃車阿梅。啲乳酪就快溶，要去二號月台落冷貨，唔該快手啲。",
        "wai3, syut3 gwai6 ce1 aa3 mui4. di1 jyu5 lok6 zau6 faai3 jung4, jiu3 heoi3 ji6 hou6 jyut6 toi4 lok6 laang5 fo3, m4 goi1 faai3 sau2 di1.",
        "Hey, it's Ah Mui in the fridge truck. The yogurt is about to melt. I need Bay 2 to drop the chilled goods, quickly please.",
      ),
    ],
  }),
  c({
    id: "yue-chan-bay3",
    caller: "Mr Chan",
    role: "customer",
    levels: ALL,
    mood: 24,
    route: "bay3",
    action: "none",
    lead: "A customer has come to collect their own goods.",
    keywords: [
      kw("三號月台", "saam1 hou6 jyut6 toi4", "Bay 3", "bay"),
      kw("客戶", "haak3 wu6", "customer", "person"),
      kw("自取", "zi6 ceoi2", "collect in person", "person"),
    ],
    segments: [
      yue(
        "你好，我係客戶陳生。嚟自取啲貨，白色貨車，話客戶自取去三號月台。",
        "nei5 hou2, ngo5 hai6 haak3 wu6 can4 saang1. lei4 zi6 ceoi2 di1 fo3, baak6 sik1 fo3 ce1, waa6 haak3 wu6 zi6 ceoi2 heoi3 saam1 hou6 jyut6 toi4.",
        "Hello, I'm customer Mr Chan. I've come to collect the goods myself, white van. They said customer collections go to Bay 3.",
      ),
    ],
  }),
  c({
    id: "yue-tail-bay4",
    caller: "Ah Sing",
    role: "driver",
    levels: ALL,
    mood: 36,
    route: "bay4",
    action: "none",
    lead: "A big machine only goes on with a tail lift.",
    keywords: [
      kw("四號月台", "sei3 hou6 jyut6 toi4", "Bay 4", "bay"),
      kw("尾板", "mei5 baan2", "tail lift", "bay"),
      kw("大機器", "daai6 gei1 hei3", "big machine", "box"),
    ],
    segments: [
      yue(
        "唔該，我部車靠尾板先至上到呢件大機器。要四號月台，普通月台入唔到。",
        "m4 goi1, ngo5 bou6 ce1 kaau3 mei5 baan2 sin1 zi3 soeng5 dou3 ni1 gin6 daai6 gei1 hei3. jiu3 sei3 hou6 jyut6 toi4, pou2 tung1 jyut6 toi4 jap6 m4 dou3.",
        "Please — this big machine only goes on with my tail lift. I need Bay 4. A normal bay can't take it.",
      ),
    ],
  }),
  c({
    id: "yue-fung-in",
    caller: "Old Fung",
    role: "supplier",
    levels: ALL,
    mood: 28,
    route: "goods-in",
    action: "none",
    lead: "A supplier is bringing new stock into the warehouse.",
    keywords: [
      kw("供應商", "gung1 jing3 soeng1", "supplier", "person"),
      kw("入倉", "jap6 cong1", "into the warehouse", "depot"),
      kw("來貨", "loi4 fo3", "inbound goods", "box"),
    ],
    segments: [
      yue(
        "我係供應商老馮。車上係新貨，要入倉，唔好帶我去出貨月台。邊度收來貨？",
        "ngo5 hai6 gung1 jing3 soeng1 lou5 fung4. ce1 soeng6 hai6 san1 fo3, jiu3 jap6 cong1, m4 hou2 daai3 ngo5 heoi3 ceot1 fo3 jyut6 toi4. bin1 dou6 sau1 loi4 fo3?",
        "I'm supplier Old Fung. The truck is new stock for the warehouse. Don't take me to an outbound bay. Where do you receive inbound goods?",
      ),
    ],
  }),
  c({
    id: "yue-ling-returns",
    caller: "Ah Ling",
    role: "customer",
    levels: ALL,
    mood: 56,
    route: "returns",
    action: "none",
    lead: "A customer at the gate wants to send the whole order back.",
    keywords: [
      kw("退貨", "teoi1 fo3", "return goods", "returns"),
      kw("客戶", "haak3 wu6", "customer", "person"),
      kw("退貨處", "teoi1 fo3 cyu3", "returns desk", "returns"),
    ],
    segments: [
      yue(
        "客戶阿玲。你哋送嚟嘅貨全錯晒，我要退貨，而家喺閘口。退貨處喺邊？",
        "haak3 wu6 aa3 ling4. nei5 dei6 sung3 lei4 ge3 fo3 cyun4 co3 saai3, ngo5 jiu3 teoi1 fo3, ji4 gaa1 hai2 zaap6 hau2. teoi1 fo3 cyu3 hai2 bin1?",
        "Customer Ah Ling. Everything you delivered is wrong and I need to return it. I'm at the gate. Where is Returns?",
      ),
    ],
  }),
  c({
    id: "yue-fong-accounts",
    caller: "Ms Fong",
    role: "customer",
    levels: ALL,
    mood: 50,
    route: "accounts",
    action: "none",
    lead: "The invoice count is wrong and needs accounts to reconcile it.",
    keywords: [
      kw("發票", "faat3 piu3", "invoice", "money"),
      kw("會計", "wui6 gai3", "accounts", "money"),
      kw("卡板", "kaat1 baan2", "pallet", "box"),
    ],
    segments: [
      yue(
        "喂，張發票有問題。寫住四十卡板，我哋只收到十四卡板。會計唔該對下數，我唔會畀假貨嘅錢。",
        "wai3, zoeng1 faat3 piu3 jau5 man6 tai4. se2 zyu6 sei3 sap6 kaat1 baan2, ngo5 dei6 zi2 sau1 dou3 sap6 sei3 kaat1 baan2. wui6 gai3 m4 goi1 deoi3 haa5 sou3, ngo5 m4 wui5 bei2 gaa2 fo3 ge3 cin4.",
        "The invoice is wrong. It says forty pallets and we only received fourteen. Accounts, please reconcile it. I will not pay for imaginary goods.",
      ),
    ],
  }),
  c({
    id: "yue-lok-cs",
    caller: "Mr Lok",
    role: "customer",
    levels: ALL,
    mood: 40,
    route: "customer-service",
    action: "none",
    lead: "A waybill has stalled and the customer wants the order traced.",
    keywords: [
      kw("客服", "haak3 fuk6", "customer service", "person"),
      kw("運單", "wan6 daan1", "waybill", "box"),
      kw("訂單", "ding6 daan1", "order", "box"),
    ],
    segments: [
      yue(
        "唔該，客服。運單 SF-778 由星期二開始一直話派緊，而家好似人間蒸發咗。我張訂單去咗邊？",
        "m4 goi1, haak3 fuk6. wan6 daan1 SF-778 jau4 sing1 kei4 ji6 hoi1 ci2 jat1 zik6 waa6 paai3 gan2, ji4 gaa1 hou2 ci5 jan4 gaan1 zing1 faat3 zo2. ngo5 zoeng1 ding6 daan1 heoi3 zo2 bin1?",
        "Customer service, please. Waybill SF-778 has said it is out for delivery since Tuesday, and now it seems to have vanished. Where has my order gone?",
      ),
    ],
  }),
  c({
    id: "yue-brakes",
    caller: "Ah Wai",
    role: "driver",
    levels: ALL,
    mood: 74,
    route: "emergency",
    action: "none",
    lead: "Brakes on the ring road. The driver is not coming into the yard.",
    keywords: [
      kw("緊急", "gan2 gap1", "emergency", "emergency"),
      kw("煞車", "saat3 ce1", "brakes", "emergency"),
      kw("拖車", "to1 ce1", "tow truck", "emergency"),
      kw("故障", "gu3 zoeng3", "breakdown", "emergency"),
    ],
    segments: [
      yue(
        "緊急！我喺環路，煞車燈成棵聖誕樹咁閃，部車自己響。我唔郁，要拖車，故障支援。",
        "gan2 gap1! ngo5 hai2 waan4 lou6, saat3 ce1 dang1 sing4 po1 sing3 daan3 syu6 gam3 sim2, bou6 ce1 zi6 gei2 hoeng2. ngo5 m4 juk1, jiu3 to1 ce1, gu3 zoeng3 zi1 wun4.",
        "Emergency! I'm on the ring road, the brake light is flashing like a Christmas tree and the lorry is making its own noise. I'm not moving. I need a tow — breakdown support.",
      ),
    ],
  }),
  c({
    id: "yue-keung-delay",
    caller: "Ah Keung",
    role: "driver",
    levels: ALL,
    mood: 42,
    route: "bay1",
    action: "delay",
    lead: "Dry outbound for the dry door, but traffic means the slot must move.",
    keywords: [
      kw("一號月台", "jat1 hou6 jyut6 toi4", "Bay 1", "bay"),
      kw("塞車", "sak1 ce1", "traffic jam", "clock"),
      kw("時段", "si4 dyun6", "time slot", "clock"),
      kw("遲", "ci4", "late", "clock"),
    ],
    segments: [
      yue(
        "阿強又打嚟。一號月台出乾貨，但係塞車塞到傻，我會遲二十分鐘。可唔可以延後嗰個時段？",
        "aa3 koeng4 jau6 daa2 lei4. jat1 hou6 jyut6 toi4 ceot1 gon1 fo3, daan6 hai6 sak1 ce1 sak1 dou3 so4, ngo5 wui5 ci4 ji6 sap6 fan1 zung1. ho2 m4 ho2 ji5 jin4 hau6 go2 go3 si4 dyun6?",
        "Ah Keung again. Bay 1 dry outbound, but the jam has fried my brain. I'll be twenty minutes late. Can you push that slot back?",
      ),
    ],
  }),
  c({
    id: "yue-mui-reroute",
    caller: "Ah Mui",
    role: "driver",
    levels: ALL,
    mood: 46,
    route: "bay2",
    action: "reroute",
    lead: "The chilled load must go to another depot instead of docking here.",
    keywords: [
      kw("二號月台", "ji6 hou6 jyut6 toi4", "Bay 2", "bay"),
      kw("冷貨", "laang5 fo3", "chilled goods", "box"),
      kw("改道", "goi2 dou6", "reroute", "depot"),
    ],
    segments: [
      yue(
        "雪櫃車唔好入二號月台喇。張單改咗，冷貨要轉去 Old Kiln Depot，唔係 Wren Yard。幫我改道。",
        "syut3 gwai6 ce1 m4 hou2 jap6 ji6 hou6 jyut6 toi4 laa3. zoeng1 daan1 goi2 zo2, laang5 fo3 jiu3 zyun3 heoi3 Old Kiln Depot, m4 hai6 Wren Yard. bong1 ngo5 goi2 dou6.",
        "Don't bring the fridge truck into Bay 2. The note changed — the chilled goods should go to Old Kiln Depot, not Wren Yard. Reroute me.",
      ),
    ],
  }),
  c({
    id: "yue-wet-noodles",
    caller: "Auntie Tam",
    role: "supplier",
    levels: ALL,
    mood: 48,
    route: "goods-in",
    action: "flag",
    lead: "Inbound noodles are soaked and must be flagged before they are booked in.",
    keywords: [
      kw("來貨", "loi4 fo3", "inbound goods", "box"),
      kw("紙箱", "zi2 soeng1", "carton", "box"),
      kw("損壞", "syun2 waai6", "damaged", "damage"),
      kw("入倉", "jap6 cong1", "into the warehouse", "depot"),
    ],
    segments: [
      yue(
        "來貨啲紙箱濕晒，麵滲咗出嚟。入倉之前請標記損壞，唔好當佢哋係正常貨。",
        "loi4 fo3 di1 zi2 soeng1 sap1 saai3, min6 saam3 zo2 ceot1 lei4. jap6 cong1 zi1 cin4 cing2 biu1 gei3 syun2 waai6, m4 hou2 dong3 keoi5 dei6 hai6 zing3 soeng4 fo3.",
        "The inbound cartons are soaked and the noodles have leaked. Before they go into the warehouse, please flag them damaged. Don't treat them as normal stock.",
      ),
    ],
  }),
  c({
    id: "yue-duck-address",
    caller: "Mr Poon",
    role: "customer",
    levels: ALL,
    mood: 52,
    route: "customer-service",
    action: "none",
    lead: "The address is wrong and the driver is lost. Customer service owns this.",
    keywords: [
      kw("客服", "haak3 fuk6", "customer service", "person"),
      kw("地址", "dei6 zi2", "address", "person"),
      kw("司機", "si1 gei1", "driver", "person"),
    ],
    segments: [
      yue(
        "唔該客服，收貨地址寫錯咗，司機圍住個鴨塘轉圈。請改地址，唔好叫佢入月台。",
        "m4 goi1 haak3 fuk6, sau1 fo3 dei6 zi2 se2 co3 zo2, si1 gei1 wai4 zyu6 go3 aap3 tong4 zyun3 hyun1. cing2 goi2 dei6 zi2, m4 hou2 giu3 keoi5 jap6 jyut6 toi4.",
        "Customer service, please — the delivery address is wrong and the driver is circling a duck pond. Change the address, and don't send them into a bay.",
      ),
    ],
  }),
  c({
    id: "yue-crate-split",
    caller: "Ah Sing",
    role: "driver",
    levels: ALL,
    mood: 44,
    route: "bay4",
    action: "flag",
    lead: "The oversized door is right, and the split crate needs a damage flag before loading.",
    keywords: [
      kw("四號月台", "sei3 hou6 jyut6 toi4", "Bay 4", "bay"),
      kw("零件", "ling4 gin6", "parts", "box"),
      kw("損壞", "syun2 waai6", "damaged", "damage"),
    ],
    segments: [
      yue(
        "四號月台嗰件大貨，紙箱裂開咗，入面嘅零件散晒。上貨之前請標記損壞。",
        "sei3 hou6 jyut6 toi4 go2 gin6 daai6 fo3, zi2 soeng1 lit6 hoi1 zo2, jap6 min6 ge3 ling4 gin6 saan3 saai3. soeng5 fo3 zi1 cin4 cing2 biu1 gei3 syun2 waai6.",
        "The oversized cargo for Bay 4 — the carton has split and the parts inside are everywhere. Please flag the damage before loading.",
      ),
    ],
  }),
  c({
    id: "yue-smashed-cups",
    caller: "Ah Ling",
    role: "customer",
    levels: ALL,
    mood: 46,
    route: "returns",
    action: "flag",
    lead: "A customer is returning smashed cups. Route the return and flag the damage.",
    keywords: [
      kw("退貨", "teoi1 fo3", "return goods", "returns"),
      kw("碎", "seoi3", "smashed", "damage"),
      kw("損壞", "syun2 waai6", "damaged", "damage"),
    ],
    segments: [
      yue(
        "客戶退貨，箱入面嘅杯碎晒。請去退貨處，順便標記損壞。",
        "haak3 wu6 teoi1 fo3, soeng1 jap6 min6 ge3 bui1 seoi3 saai3. cing2 heoi3 teoi1 fo3 cyu3, seon6 bin6 biu1 gei3 syun2 waai6.",
        "A customer is returning goods. The cups in the box are smashed. Send them to Returns, and flag the damage while you're at it.",
      ),
    ],
  }),
  c({
    id: "yue-tail-switch",
    caller: "Ah Sing",
    role: "driver",
    levels: ALL,
    mood: 54,
    route: "bay4",
    action: "delay",
    lead: "Oversized goods, the tail lift has died, and the slot needs delaying.",
    keywords: [
      kw("四號月台", "sei3 hou6 jyut6 toi4", "Bay 4", "bay"),
      kw("時段", "si4 dyun6", "time slot", "clock"),
      kw("上貨", "soeng5 fo3", "load the goods", "box"),
    ],
    segments: [
      yue(
        "唔該，四號月台嗰單大貨，",
        "m4 goi1, sei3 hou6 jyut6 toi4 go2 daan1 daai6 fo3,",
        "Please, that oversized job for Bay 4 —",
      ),
      en("the tail lift died halfway up the ramp."),
      yue(
        "可唔可以延後個時段，等維修好先至上貨？",
        "ho2 m4 ho2 ji5 jin4 hau6 go3 si4 dyun6, dang2 wai4 sau1 hou2 sin1 zi3 soeng5 fo3?",
        "Can you delay the slot until it's repaired, and load afterwards?",
      ),
    ],
  }),
  c({
    id: "yue-puncture",
    caller: "Ah Wai",
    role: "driver",
    levels: BUSY,
    garbled: true,
    mood: 70,
    route: "emergency",
    action: "none",
    lead: "A bad line, but the tyre is blown on the ring road. Breakdown, not a door.",
    keywords: [
      kw("緊急", "gan2 gap1", "emergency", "emergency"),
      kw("爆咗呔", "baau3 zo2 taai1", "blown a tyre", "emergency"),
      kw("故障", "gu3 zoeng3", "breakdown", "emergency"),
    ],
    segments: [
      yue(
        "緊急，我喺環路爆咗呔，而家企喺慢線。要故障支援，唔好派我去月台。",
        "gan2 gap1, ngo5 hai2 waan4 lou6 baau3 zo2 taai1, ji4 gaa1 kei5 hai2 maan6 sin3. jiu3 gu3 zoeng3 zi1 wun4, m4 hou2 paai3 ngo5 heoi3 jyut6 toi4.",
        "Emergency — I've blown a tyre on the ring road and I'm sitting in the slow lane. I need breakdown support. Don't send me to a bay.",
      ),
    ],
  }),
  c({
    id: "yue-cny-hampers",
    caller: "Auntie Tam",
    role: "customer",
    levels: RUSH,
    mood: 34,
    route: "bay3",
    action: "none",
    lead: "A customer is collecting New Year hampers in person.",
    keywords: [
      kw("三號月台", "saam1 hou6 jyut6 toi4", "Bay 3", "bay"),
      kw("年貨禮盒", "nin4 fo3 lai5 hap6", "New Year hamper", "box"),
      kw("自取", "zi6 ceoi2", "collect in person", "person"),
    ],
    segments: [
      yue(
        "新年旺到爆！客戶要自取年貨禮盒，紅色貨車，三號月台係咪啱？",
        "san1 nin4 wong6 dou3 baau3! haak3 wu6 jiu3 zi6 ceoi2 nin4 fo3 lai5 hap6, hung4 sik1 fo3 ce1, saam1 hou6 jyut6 toi4 hai6 mai6 ngaam1?",
        "New Year trade is slammed! A customer is collecting festive hampers, red van. Is Bay 3 right?",
      ),
    ],
  }),
  c({
    id: "yue-cny-cakes",
    caller: "Old Fung",
    role: "supplier",
    levels: RUSH,
    mood: 50,
    route: "goods-in",
    action: "flag",
    lead: "Inbound New Year cakes are crushed and must be flagged, not booked in.",
    keywords: [
      kw("蘿蔔糕", "lo4 baak6 gou1", "turnip cake", "box"),
      kw("來貨", "loi4 fo3", "inbound goods", "box"),
      kw("損壞", "syun2 waai6", "damaged", "damage"),
      kw("入倉", "jap6 cong1", "into the warehouse", "depot"),
    ],
    segments: [
      yue(
        "啲蘿蔔糕壓扁咗，入倉唔得。來貨要標記損壞，否則新年禮盒變成年糕醬。",
        "di1 lo4 baak6 gou1 aat3 bin2 zo2, jap6 cong1 m4 dak1. loi4 fo3 jiu3 biu1 gei3 syun2 waai6, fau2 zak1 san1 nin4 lai5 hap6 bin3 sing4 nin4 gou1 zoeng3.",
        "The turnip cakes are squashed and can't go into stock. Flag the inbound goods as damaged, or the New Year hampers become turnip-cake paste.",
      ),
    ],
  }),
  c({
    id: "yue-cny-invoice",
    caller: "Ms Fong",
    role: "customer",
    levels: RUSH,
    mood: 48,
    route: "accounts",
    action: "none",
    lead: "A New Year invoice has extra pallets. Accounts needs to fix the numbers.",
    keywords: [
      kw("會計", "wui6 gai3", "accounts", "money"),
      kw("卡板", "kaat1 baan2", "pallet", "box"),
    ],
    segments: [
      yue("會計唔該，", "wui6 gai3 m4 goi1,", "Accounts, please —"),
      en("the New Year invoice is celebrating without us."),
      yue(
        "張單多咗八卡板，數唔啱。",
        "zoeng1 daan1 do1 zo2 baat3 kaat1 baan2, sou3 m4 ngaam1.",
        "The bill has eight extra pallets and the numbers don't match.",
      ),
    ],
  }),
  c({
    id: "cmn-zhou-bay1",
    caller: "Old Zhou",
    role: "driver",
    levels: ALL,
    mood: 30,
    route: "bay1",
    action: "none",
    lead: "Dry goods leaving the warehouse, booked on the dry door.",
    keywords: [
      kw("一号月台", "yī hào yuètái", "Bay 1", "bay"),
      kw("干货", "gānhuò", "dry goods", "box"),
      kw("出库", "chūkù", "outbound from the warehouse", "box"),
    ],
    segments: [
      cmn(
        "你好，我是司机老周，蓝色货车。干货出库，预约在一号月台，我已经到门口了。",
        "Nǐ hǎo, wǒ shì sījī Lǎo Zhōu, lánsè huòchē. Gānhuò chūkù, yùyuē zài yī hào yuètái, wǒ yǐjīng dào ménkǒu le.",
        "Hello, I'm driver Old Zhou, blue lorry. Dry goods outbound, booked on Bay 1. I'm already at the gate.",
      ),
    ],
  }),
  c({
    id: "cmn-sun-bay2",
    caller: "Xiao Sun",
    role: "driver",
    levels: ALL,
    mood: 48,
    route: "bay2",
    action: "none",
    lead: "A reefer truck needs the chilled door immediately.",
    keywords: [
      kw("二号月台", "èr hào yuètái", "Bay 2", "bay"),
      kw("冷藏", "lěngcáng", "refrigerated", "box"),
      kw("酸奶", "suānnǎi", "yogurt", "box"),
      kw("冷货", "lěnghuò", "chilled goods", "box"),
    ],
    segments: [
      cmn(
        "冷藏车小孙。酸奶托盘在升温，请马上把我排到二号月台卸冷货。",
        "Lěngcáng chē Xiǎo Sūn. Suānnǎi tuōpán zài shēngwēn, qǐng mǎshàng bǎ wǒ pái dào èr hào yuètái xiè lěnghuò.",
        "Xiao Sun in the reefer. The yogurt pallets are warming up. Put me on Bay 2 right now to unload the chilled goods.",
      ),
    ],
  }),
  c({
    id: "cmn-lin-bay3",
    caller: "Ms Lin",
    role: "customer",
    levels: ALL,
    mood: 24,
    route: "bay3",
    action: "none",
    lead: "A customer is here to collect an order themselves.",
    keywords: [
      kw("三号月台", "sān hào yuètái", "Bay 3", "bay"),
      kw("客户", "kèhù", "customer", "person"),
      kw("自提", "zìtí", "customer collection", "person"),
    ],
    segments: [
      cmn(
        "我是客户林女士，开白色货车来自提。前台说客户自提走三号月台。",
        "Wǒ shì kèhù Lín nǚshì, kāi báisè huòchē lái zìtí. Qiántái shuō kèhù zìtí zǒu sān hào yuètái.",
        "I'm customer Ms Lin, here in a white van to collect. Reception said customer pickups use Bay 3.",
      ),
    ],
  }),
  c({
    id: "cmn-wei-bay4",
    caller: "Mr Wei",
    role: "driver",
    levels: ALL,
    mood: 36,
    route: "bay4",
    action: "none",
    lead: "The load is too tall for a normal door. It needs a tail lift.",
    keywords: [
      kw("四号月台", "sì hào yuètái", "Bay 4", "bay"),
      kw("尾板", "wěibǎn", "tail lift", "bay"),
    ],
    segments: [
      cmn(
        "这票货太高，只有带尾板的四号月台才装得上。别把我排去普通月台。",
        "Zhè piào huò tài gāo, zhǐyǒu dài wěibǎn de sì hào yuètái cái zhuāng de shàng. Bié bǎ wǒ pái qù pǔtōng yuètái.",
        "This consignment is too tall. Only Bay 4 with a tail lift can load it. Don't put me on a normal bay.",
      ),
    ],
  }),
  c({
    id: "cmn-chenji-in",
    caller: "Chenji Desk",
    role: "supplier",
    levels: ALL,
    mood: 28,
    route: "goods-in",
    action: "none",
    lead: "A supplier is delivering new cartons into the warehouse.",
    keywords: [
      kw("供应商", "gōngyìngshāng", "supplier", "person"),
      kw("进货处", "jìnhuò chù", "goods-in", "depot"),
      kw("仓库", "cāngkù", "warehouse", "depot"),
    ],
    segments: [
      cmn(
        "供应商陈记纸箱。我们是送新货进仓库，不是来装车。请指引到进货处。",
        "Gōngyìngshāng Chénjì zhǐxiāng. Wǒmen shì sòng xīn huò jìn cāngkù, bú shì lái zhuāngchē. Qǐng zhǐyǐn dào jìnhuò chù.",
        "Supplier Chenji Cartons. We're delivering new stock into the warehouse, not here to load a truck. Please direct us to Goods-In.",
      ),
    ],
  }),
  c({
    id: "cmn-gao-returns",
    caller: "Ms Gao",
    role: "customer",
    levels: ALL,
    mood: 58,
    route: "returns",
    action: "none",
    lead: "A customer is returning a completely wrong delivery.",
    keywords: [
      kw("退货", "tuìhuò", "return goods", "returns"),
      kw("退货处", "tuìhuò chù", "returns desk", "returns"),
      kw("客户", "kèhù", "customer", "person"),
    ],
    segments: [
      cmn(
        "客户要退货。你们送来的台灯全是狗粮，我现在在门口，请安排退货处。",
        "Kèhù yào tuìhuò. Nǐmen sòng lái de táidēng quán shì gǒuliáng, wǒ xiànzài zài ménkǒu, qǐng ānpái tuìhuò chù.",
        "A customer needs to return goods. The desk lamps you sent are all dog food. I'm at the gate — please arrange Returns.",
      ),
    ],
  }),
  c({
    id: "cmn-bao-accounts",
    caller: "Mr Bao",
    role: "customer",
    levels: ALL,
    mood: 50,
    route: "accounts",
    action: "none",
    lead: "The invoice total does not match the signed pallets.",
    keywords: [
      kw("发票", "fāpiào", "invoice", "money"),
      kw("财务", "cáiwù", "accounts", "money"),
      kw("会计", "kuàijì", "accountant", "money"),
    ],
    segments: [
      cmn(
        "财务你好。发票金额对不上，写了四十托，我们只签收了十四托。请会计核对，这钱我不能付。",
        "Cáiwù nǐ hǎo. Fāpiào jīn'é duì bu shàng, xiě le sìshí tuō, wǒmen zhǐ qiānshōu le shísì tuō. Qǐng kuàijì héduì, zhè qián wǒ bù néng fù.",
        "Hello, accounts. The invoice total doesn't match — it says forty pallets and we only signed for fourteen. Please reconcile it. I can't pay this.",
      ),
    ],
  }),
  c({
    id: "cmn-pei-cs",
    caller: "Ms Pei",
    role: "customer",
    levels: ALL,
    mood: 40,
    route: "customer-service",
    action: "none",
    lead: "Tracking has frozen and the customer wants the order checked.",
    keywords: [
      kw("客服", "kèfú", "customer service", "person"),
      kw("运单", "yùndān", "waybill", "box"),
      kw("订单", "dìngdān", "order", "box"),
    ],
    segments: [
      cmn(
        "客服吗？运单 SF-221 从周二起就显示配送中，货像蒸发了。帮我查一下订单。",
        "Kèfú ma? Yùndān SF-221 cóng zhōu'èr qǐ jiù xiǎnshì pèisòng zhōng, huò xiàng zhēngfā le. Bāng wǒ chá yíxià dìngdān.",
        "Customer service? Waybill SF-221 has shown out-for-delivery since Tuesday and the goods seem to have vanished. Please check the order.",
      ),
    ],
  }),
  c({
    id: "cmn-han-brakes",
    caller: "Mr Han",
    role: "driver",
    levels: ALL,
    mood: 74,
    route: "emergency",
    action: "none",
    lead: "Brake failure on the ring road. Send rescue, not a door.",
    keywords: [
      kw("紧急", "jǐnjí", "emergency", "emergency"),
      kw("刹车", "shāchē", "brakes", "emergency"),
      kw("救援", "jiùyuán", "rescue", "emergency"),
    ],
    segments: [
      cmn(
        "紧急！我在环路上刹车失灵，车子停在慢车道，需要道路救援，别再叫我进月台。",
        "Jǐnjí! Wǒ zài huánlù shàng shāchē shīlíng, chēzi tíng zài màn chēdào, xūyào dàolù jiùyuán, bié zài jiào wǒ jìn yuètái.",
        "Emergency! My brakes failed on the ring road. The lorry is stopped in the slow lane. I need roadside rescue — stop telling me to enter a bay.",
      ),
    ],
  }),
  c({
    id: "cmn-zhou-delay",
    caller: "Old Zhou",
    role: "driver",
    levels: ALL,
    mood: 42,
    route: "bay1",
    action: "delay",
    lead: "Dry outbound will miss the dry door. Push the slot back.",
    keywords: [
      kw("一号月台", "yī hào yuètái", "Bay 1", "bay"),
      kw("时段", "shíduàn", "time slot", "clock"),
      kw("堵", "dǔ", "jammed", "clock"),
    ],
    segments: [
      cmn(
        "老周。一号月台的干货我赶不上了，高速堵了二十分钟。请把这个时段往后延。",
        "Lǎo Zhōu. Yī hào yuètái de gānhuò wǒ gǎn bu shàng le, gāosù dǔ le èrshí fēnzhōng. Qǐng bǎ zhège shíduàn wǎng hòu yán.",
        "Old Zhou. I can't make the Bay 1 dry-goods slot. The motorway held me for twenty minutes. Please push this time slot back.",
      ),
    ],
  }),
  c({
    id: "cmn-qiu-reroute",
    caller: "Ms Qiu",
    role: "driver",
    levels: ALL,
    mood: 46,
    route: "bay2",
    action: "reroute",
    lead: "Chilled goods should be sent on to another depot.",
    keywords: [
      kw("二号月台", "èr hào yuètái", "Bay 2", "bay"),
      kw("冷货", "lěnghuò", "chilled goods", "box"),
      kw("改送到", "gǎi sòng dào", "reroute delivery to", "depot"),
    ],
    segments: [
      cmn(
        "冷货不要进二号月台了。单据改了，请改送到 Old Kiln Depot，不是 Wren Yard。",
        "Lěnghuò bú yào jìn èr hào yuètái le. Dānjù gǎi le, qǐng gǎi sòng dào Old Kiln Depot, bú shì Wren Yard.",
        "Don't bring the chilled goods into Bay 2. The paperwork changed. Please reroute them to Old Kiln Depot, not Wren Yard.",
      ),
    ],
  }),
  c({
    id: "cmn-shen-wet",
    caller: "Mr Shen",
    role: "supplier",
    levels: ALL,
    mood: 48,
    route: "goods-in",
    action: "flag",
    lead: "Inbound cartons are wet. Flag the damage before putaway.",
    keywords: [
      kw("进货", "jìnhuò", "inbound goods", "box"),
      kw("货损", "huòsǔn", "goods damage", "damage"),
      kw("纸箱", "zhǐxiāng", "carton", "box"),
    ],
    segments: [
      cmn(
        "进货的纸箱全湿了，面条漏出来。入库前请标记货损，不要当正常库存。",
        "Jìnhuò de zhǐxiāng quán shī le, miàntiáo lòu chūlái. Rùkù qián qǐng biāojì huòsǔn, bú yào dāng zhèngcháng kùcún.",
        "The inbound cartons are all wet and the noodles are leaking. Flag the damage before putaway. Don't book them as normal stock.",
      ),
    ],
  }),
  c({
    id: "cmn-deng-battery",
    caller: "Mr Deng",
    role: "driver",
    levels: ALL,
    mood: 68,
    route: "emergency",
    action: "none",
    lead: "The lorry will not start. It needs rescue outside the yard.",
    keywords: [
      kw("救援", "jiùyuán", "rescue", "emergency"),
      kw("电瓶", "diànpíng", "battery", "emergency"),
      kw("打不着火", "dǎ bù zháo huǒ", "won't start", "emergency"),
    ],
    segments: [
      cmn(
        "车子打不着火，电瓶没电，我停在货场外面。要道路救援，别给我排月台。",
        "Chēzi dǎ bù zháo huǒ, diànpíng méi diàn, wǒ tíng zài huòchǎng wàimiàn. Yào dàolù jiùyuán, bié gěi wǒ pái yuètái.",
        "The lorry won't start, the battery is flat, and I'm parked outside the yard. I need roadside rescue. Don't allocate me a bay.",
      ),
    ],
  }),
  c({
    id: "cmn-ruan-crate",
    caller: "Ms Ruan",
    role: "driver",
    levels: ALL,
    mood: 44,
    route: "bay4",
    action: "flag",
    lead: "The oversized door is right, and the split crate must be flagged before loading.",
    keywords: [
      kw("四号月台", "sì hào yuètái", "Bay 4", "bay"),
      kw("货损", "huòsǔn", "goods damage", "damage"),
      kw("零件", "língjiàn", "parts", "box"),
    ],
    segments: [
      cmn(
        "四号月台那件大货，木箱裂了，零件撒了一地。装车前请标记货损。",
        "Sì hào yuètái nà jiàn dà huò, mùxiāng liè le, língjiàn sā le yì dì. Zhuāngchē qián qǐng biāojì huòsǔn.",
        "The oversized piece for Bay 4 — the crate has split and parts are all over the floor. Flag the damage before loading.",
      ),
    ],
  }),
  c({
    id: "cmn-tao-cups",
    caller: "Ms Tao",
    role: "customer",
    levels: ALL,
    mood: 46,
    route: "returns",
    action: "flag",
    lead: "A customer return of smashed cups. Send it to returns and flag the damage.",
    keywords: [
      kw("退货", "tuìhuò", "return goods", "returns"),
      kw("货损", "huòsǔn", "goods damage", "damage"),
      kw("碎", "suì", "smashed", "damage"),
    ],
    segments: [
      cmn(
        "客户退货，箱子里的杯子全碎了。请送到退货处，并标记货损。",
        "Kèhù tuìhuò, xiāngzi lǐ de bēizi quán suì le. Qǐng sòng dào tuìhuò chù, bìng biāojì huòsǔn.",
        "Customer return. The cups in the box are all smashed. Send them to Returns and flag the damage.",
      ),
    ],
  }),
  c({
    id: "cmn-luo-switch",
    caller: "Ms Luo",
    role: "customer",
    levels: BUSY,
    mood: 54,
    route: "customer-service",
    action: "none",
    lead: "The address is wrong. Customer service should change it. No door.",
    keywords: [
      kw("客服", "kèfú", "customer service", "person"),
      kw("地址", "dìzhǐ", "address", "person"),
      kw("订单", "dìngdān", "order", "box"),
    ],
    segments: [
      cmn(
        "客服你好，订单地址写错了，",
        "Kèfú nǐ hǎo, dìngdān dìzhǐ xiě cuò le,",
        "Hello customer service, the order address is wrong —",
      ),
      en("the driver is circling a duck pond,"),
      cmn(
        "请帮我改收货地址，先别让他进任何月台。",
        "qǐng bāng wǒ gǎi shōuhuò dìzhǐ, xiān bié ràng tā jìn rènhé yuètái.",
        "Please change the delivery address, and don't let him into any bay yet.",
      ),
    ],
  }),
  c({
    id: "cmn-wen-static",
    caller: "Ms Wen",
    role: "customer",
    levels: BUSY,
    garbled: true,
    mood: 48,
    route: "accounts",
    action: "none",
    lead: "A bad line about an invoice that does not match. Accounts, not a loading door.",
    keywords: [
      kw("财务", "cáiwù", "accounts", "money"),
      kw("发票", "fāpiào", "invoice", "money"),
      kw("会计", "kuàijì", "accountant", "money"),
      kw("月结", "yuèjié", "monthly statement", "money"),
    ],
    segments: [
      cmn(
        "财务，这张发票的金额少了一截，月结对不上，请会计处理，我不是来装货的。",
        "Cáiwù, zhè zhāng fāpiào de jīn'é shǎo le yì jié, yuèjié duì bu shàng, qǐng kuàijì chǔlǐ, wǒ bú shì lái zhuānghuò de.",
        "Accounts — this invoice is short a chunk and the monthly statement doesn't match. Please let accounts handle it. I'm not here to load goods.",
      ),
    ],
  }),
  c({
    id: "cmn-cny-horn",
    caller: "Mr Guo",
    role: "driver",
    levels: RUSH,
    mood: 38,
    route: "bay1",
    action: "none",
    lead: "Outbound New Year hampers are booked on the dry door.",
    keywords: [
      kw("一号月台", "yī hào yuètái", "Bay 1", "bay"),
      kw("年货礼盒", "niánhuò lǐhé", "New Year hamper", "box"),
      kw("出库", "chūkù", "outbound from the warehouse", "box"),
    ],
    segments: [
      cmn(
        "春节加单。出库的年货礼盒走一号月台，司机已经在门口按喇叭了。",
        "Chūnjié jiā dān. Chūkù de niánhuò lǐhé zǒu yī hào yuètái, sījī yǐjīng zài ménkǒu àn lǎba le.",
        "Chinese New Year extra orders. The outbound hampers go through Bay 1. The driver is already honking at the gate.",
      ),
    ],
  }),
  c({
    id: "cmn-cny-couplets",
    caller: "Ms He",
    role: "customer",
    levels: RUSH,
    mood: 52,
    route: "returns",
    action: "none",
    lead: "Printed New Year couplets are wrong and the whole carton is a return.",
    keywords: [
      kw("退货处", "tuìhuò chù", "returns desk", "returns"),
      kw("春联", "chūnlián", "New Year couplets", "box"),
      kw("客户", "kèhù", "customer", "person"),
    ],
    segments: [
      cmn(
        "退货处有人吗？客户说春联印反了，整箱要退。",
        "Tuìhuò chù yǒu rén ma? Kèhù shuō chūnlián yìn fǎn le, zhěng xiāng yào tuì.",
        "Is anyone at Returns? The customer says the New Year couplets were printed backwards and the whole carton has to go back.",
      ),
      en("They would like this to be someone else's problem."),
    ],
  }),
];
