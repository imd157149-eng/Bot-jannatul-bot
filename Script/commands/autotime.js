// ╔══════════════════════════════════════════════════╗
// ║  👑 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 👑                  ║
// ║  𝐎𝐖𝐍𝐄𝐑: 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴              ║
// ║  🚫 কপি করবা না / চুরি করবা না                ║
// ║  🚫 এই ফাইল শুধু 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 এর জন্য ║
// ║  🕐 AUTO TIME - DHAKA TIME - 1 HOUR POR POR   ║
// ║  ❌ ভিতরে কোনো টাইম লেখা নাই - অটো ঢাকা টাইম  ║
// ╚══════════════════════════════════════════════════╝

const OWNER_NAME = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";
const OWNER_UID = "61595569885369"; // 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴

// ====== ঢাকার টাইম নেওয়া - কোনো টাইম লেখা নাই, অটো আসবে ======
function getDhakaTime() {
  // 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 - Asia/Dhaka
  const now = new Date();
  const options = {
    timeZone: "Asia/Dhaka",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  };
  const parts = new Intl.DateTimeFormat("bn-BD", options).formatToParts(now);
  const get = (t) => parts.find(p => p.type === t)?.value || "";

  const hour12 = get("hour");
  const minute = get("minute");
  const dayPeriod = get("dayPeriod"); // সকাল / দুপুর / বিকাল / রাত - অটো
  const weekday = get("weekday");
  const day = get("day");
  const month = get("month");
  const year = get("year");

  // শুভেচ্ছা - টাইম দেখে অটো বদলাবে, ভিতরে টাইম লেখা নাই
  const hour24 = parseInt(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "numeric", hour12: false }).format(now));
  let wish = "";
  let emoji = "";
  if (hour24 >= 5 && hour24 < 12) { wish = "শুভ সকাল"; emoji = "🌅"; }
  else if (hour24 >= 12 && hour24 < 15) { wish = "শুভ দুপুর"; emoji = "☀️"; }
  else if (hour24 >= 15 && hour24 < 18) { wish = "শুভ বিকাল"; emoji = "🌇"; }
  else if (hour24 >= 18 && hour24 < 20) { wish = "শুভ সন্ধ্যা"; emoji = "🌆"; }
  else { wish = "শুভ রাত"; emoji = "🌙"; }

  return { timeStr: `${hour12}:${minute} ${dayPeriod}`, fullDate: `${weekday}, ${day} ${month} ${year}`, wish, emoji, hour24 };
}

// ====== নতুন স্টাইল বক্স - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 ======
function timeBox() {
  const t = getDhakaTime();
  return `╭─⭓ ${t.emoji} 𝗔𝗨𝗧𝗢 𝗧𝗜𝗠𝗘 - 𝗗𝗛𝗔𝗞𝗔 ⭓
│
│ ${t.emoji} ${t.wish} সবাইকে
│
│ 🕐 এখন সময়: ${t.timeStr}
│ 📅 আজ: ${t.fullDate}
│ 📍 লোকেশন: ঢাকা, বাংলাদেশ
│ ⏰ ১ ঘন্টা পর পর অটো সময় জানিয়ে দিবো
│
╰─⭓ 👑 ${OWNER_NAME}`;
}

let intervalStarted = false;

module.exports = {
  config: {
    name: "autotime",
    version: "20.0.0",
    author: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    countDown: 5,
    role: 2, // শুধু বস - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚥𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴
    shortDescription: "Auto Time Dhaka - 1 Hour Por Por - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    longDescription: "ভিতরে কোনো টাইম নাই, ঢাকার টাইম অটো নিয়ে ১ ঘন্টা পর পর গ্রুপে দিবে - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    category: "system",
    guide: { en: "{pn} on / {pn} off / {pn} now - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴" }
  },

  // ====== বট চালু হইলেই অটো শুরু - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 ======
  onStart: async function ({ message, args, event, api }) {
    const cmd = (args[0] || "").toLowerCase();

    // .autotime now - এখনকার ঢাকার টাইম দেখবে
    if (cmd === "now" || cmd === "time") {
      return message.reply(timeBox());
    }

    // .autotime off - বন্ধ করবে
    if (cmd === "off" || cmd === "stop") {
      if (String(event.senderID) !== OWNER_UID) return message.reply(`╭─⭓ ⛔ 𝗢𝗡𝗟𝗬 𝗕𝗢𝗦𝗦 ⭓\n│\n│ এইটা শুধু বস বন্ধ করতে পারবে\n│\n╰─⭓ 👑 ${OWNER_NAME}`);
      global.rayhanAutoTimeOff = true;
      return message.reply(`╭─⭓ 🕐 𝗔𝗨𝗧𝗢 𝗧𝗜𝗠𝗘 𝗢𝗙𝗙 ⭓\n│\n│ ❌ অটো টাইম বন্ধ করে দেওয়া হইছে\n│\n╰─⭓ 👑 ${OWNER_NAME}`);
    }

    // .autotime on - চালু করবে
    if (cmd === "on" || cmd === "start") {
      global.rayhanAutoTimeOff = false;
      startAutoTime(api);
      return message.reply(`╭─⭓ 🕐 𝗔𝗨𝗧𝗢 𝗧𝗜𝗠𝗘 𝗢𝗡 ⭓\n│\n│ ✅ অটো টাইম চালু হয়ে গেছে\n│ ⏰ ১ ঘন্টা পর পর ঢাকার টাইম গ্রুপে যাবে\n│\n╰─⭓ 👑 ${OWNER_NAME}`);
    }

    // কোনো কমান্ড ছাড়া লিখলে স্ট্যাটাস দেখাবে
    if (!intervalStarted) startAutoTime(api);
    return message.reply(`╭─⭓ 🕐 𝗔𝗨𝗧𝗢 𝗧𝗜𝗠𝗘 ⭓\n│\n│ ✅ অটো টাইম চালু আছে\n│ ⏰ ১ ঘন্টা পর পর গ্রুপে সময় যাবে\n│ 📍 টাইম জোন: ঢাকা (Asia/Dhaka)\n│ ❌ ভিতরে কোনো টাইম লেখা নাই - অটো\n│\n│ 💡 বন্ধ করতে: .autotime off\n│ 💡 এখন দেখতে: .autotime now\n│\n╰─⭓ 👑 ${OWNER_NAME}`);
  },

  // ====== কেউ .autotime লিখলেও চলবে ======
  onChat: async function ({ event }) {
    if (intervalStarted) return;
    // বট চালু হইলেই ১ বার স্টার্ট হবে
    return;
  }
};

// ====== মেইন সিস্টেম - ১ ঘন্টা পর পর - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 ======
function startAutoTime(api) {
  if (intervalStarted) return;
  intervalStarted = true;
  global.rayhanAutoTimeOff = false;

  // ১ ঘন্টা = 3600000 মিলি সেকেন্ড - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴
  setInterval(async () => {
    try {
      // বন্ধ থাকলে পাঠাবে না
      if (global.rayhanAutoTimeOff === true) return;
      // system off থাকলে পাঠাবে না
      if (global.rayhanSystem && global.rayhanSystem.allOff === true) return;
      if (global.rayhanSystem && global.rayhanSystem.offList && global.rayhanSystem.offList.includes("autotime")) return;

      const msg = timeBox();

      // সব গ্রুপে পাঠানো - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴
      const allThreads = global.db?.allThreadData || [];
      // যদি ডাটা না থাকে, api দিয়ে নিবে
      let threadIDs = [];
      if (allThreads.length > 0) {
        threadIDs = allThreads.map(t => t.threadID);
      } else {
        try {
          const list = await api.getThreadList(100, null, ["INBOX"]);
          threadIDs = list.filter(t => t.isGroup).map(t => t.threadID);
        } catch (e) { threadIDs = []; }
      }

      for (const tid of threadIDs) {
        try {
          await api.sendMessage(msg, tid);
          // একটার পর একটা যেন স্প্যাম না হয় - 2 সেকেন্ড গ্যাপ
          await new Promise(r => setTimeout(r, 2000));
        } catch (e) {}
      }
    } catch (e) {}
  }, 3600000); // <-- ১ ঘন্টা পর পর - এখানে কোনো নির্দিষ্ট টাইম নাই
}
// ╔══════════════════════════════════════════════════╗
// ║  END - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴                  ║
// ║  𝐎𝐖𝐍𝐄𝐑: 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴              ║
// ╚══════════════════════════════════════════════════╝
