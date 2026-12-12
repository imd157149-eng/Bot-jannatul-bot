// 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 - MERAI JANU - NORMAL - NO FOOTER
const axios = require("axios");
const baseApiUrl = "https://noobs-api.top/dipto/baby";

module.exports = {
  config: {
    name: "merai_janu",
    aliases: ["janu", "baby"],
    version: "2.0.0",
    author: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    countDown: 3,
    role: 0,
    category: "fun",
    shortDescription: "Merai Janu - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    longDescription: "Janu বললেই নরমাল রিপ্লাই - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
    guide: { en: "janu / baby / bot লিখলেই চলবে" }
  },

  LINES: [
    "🥶💔 Ei site keu jamaiyer buke keu bouyer buke, ar amar bos Rayhan Fb buke 🥹🪶",
    "🥶📱 Ei site karo hat gorom karo pa gorom, amar sudhu mobile gorom 🫠",
    "🥶🛌 Site aslei sobai jora khuje, ami khuji ekta mota katha 🥹",
    "🥶☕ Keu bole sit romantic, amar kache sit mane kapa ar cha khawa ☕",
    "🥶😂 Ei site premik premika golpo kore, ar ami golpo kori Fb er sathe 😂",
    "🥶⚔️ Site leper vitor theke ber howai sobcheye boro juddho 🥶",
    "🥶😩 Jamaiyer ador ache bouyer ador ache, amar ache sudhu mayer boka 🥹",
    "🥶☕ Ei site keu hat dhore hate, ami hat dhore hati chayer cup ☕",
    "🥶😴 Sit mane sokal bela uthte deri ar mayer jhari 😩",
    "🥶🚿 Keu site kape bouyer jonno, ami kapi gosol korte gele 🥶",
    "🔥😎 Rayhan mane brand, sit o Rayhan ke kabu korte pare na 🔥",
    "🥶💔 Ei site single rai more, couple ra bache 🥹",
    "🥶🛌 Sit elei mone hoy keu ekjon thakle valo hoto, pore mone hoy kathai valo 🥹",
    "🥶🛌 Bou thakle sit lage na sunsi, amar to katha diyeo sit lage 🥶",
    "💔📱 Ei site Fb i amar bou, Fb i amar jamai 😂",
    "🥶🖤 Sit kale rat boro hoy, amar kosto o boro hoy 🖤",
    "😋🍰 Keu pitha khay sosur bari, ami pitha khai nijer bari bose 😋",
    "🥶😴 Sit elei prem bare jay, amar sudhu ghum bare jay 😴",
    "🥶🥹 Ei site jamai ador pay, ami pai thanda panir cheka 🥹",
    "🔥❤️ Rayhan ke sit dhorte pare na, karon Rayhan nijei ekta agun 🔥",
    "☕🥶 Siter sokale cha na pele mone hoy din tai mati ☕",
    "😂💸 Keu bole biye kor sit lagbe na, ami boli katha kin taka bachbe 😂",
    "🥶💗 Ei site sobai romantic, sudhu ami eka kathar vitore romantic 🥹",
    "😋🍯 Sit mane khejurer ros, pitha ar mayer hater pitha 😋",
    "🥶🥹 Jamai hoye sit katanor sopno dekhi, apatot single i katai 🥹",
    "🥶🛌 Ei site keu karo buke matha rakhe, ami rakhi balise 🛌",
    "🥶📱 Sit kale mobile tao thanda hoye jay, sudhu amar mon tai gorom thake na 🖤",
    "🥶💔 Bouyer buke sit palay sunsi, amar sit to Fb teo palay na 🥹",
    "😎🔥 Rayhan ekai hajar, sit ki ar korbe 😎",
    "🥶😂 Ei site gosol kora mane jibon juddho jita 😂🥶",
    "🥶😂 Sit ele sobai couple hoye jay, ami hoye jai kathal 😂",
    "🥶🧥 Keu site hat dhore, ami site pokete hat dhukiye rakhi 🧥",
    "🥶💔 Ei site prem korle hat gorom thake, ami prem kori na tai hat thanda 🥶",
    "🥶🍚 Jamaiyer vagge pitha, amar vagge sudhu thanda vat 🥹",
    "🥶😴 Sit kale ghum theke utha sobcheye kothin kaj 😴🥶",
    "🥶🫂 Ei site keu bouke joriye dhore, ami joriye dhori katha ke 🥹",
    "🔥😎 Rayhan ke chaile sit o gorom hoye jay 🔥",
    "☕🥶 Sit mane mayer boka, leper om ar chayer dhoa ☕",
    "😌💗 Ei site single thakai shanti, karo jhogra sojjo korte hoy na 😌",
    "🥶🏠 Keu site hanimun e jay, ami site barir chadeo jai na 🥶",
    "💗📱 Sit kale Fb chalanai sobcheye boro prem 🖤",
    "🥶🥹 Ei site jamai howar sopno dekha cheletai ami 🥹",
    "🥶💔 Sit elei mone pore, keu ekjon thakle katha vag kore nitam 🥹",
    "🥶🥶 Bou nai bole ki sit lagbe na, lagbe double lagbe 🥶🥶",
    "😎🌟 Ei site Rayhan mane Fb er hero 😎",
    "🥶💔 Sit kale lep chara premika charar motoi kostokor 🥹",
    "🥶📝 Keu site kape, ami site kapi ar post kori 😂",
    "🍚☕ Ei site gorom vat ar gorom cha i amar valobasa 🍚☕",
    "🥹💗 Jamai bou sobai sukhi, sudhu ami Fb te sukhi 🥹",
    "🖤🥹 Ei site amar ek tai chawa, Rayhan ke vule na jawa 🖤",
    "🥺😽🌷 Need Real Love 🌷😽🥺",
    "🥹💗🌸 Need Someone Special 🌸💗🥹",
    "😽🫶🌷 Need Your Care 🌷🫶😽",
    "🥺❤️‍🩹🌹 Need True Heart 🌹❤️‍🩹🥺",
    "😘💌🌷 Need Only You 🌷💌😘",
    "🥺💕🌷 Need Your Love 🌷💕🥺",
    "🫶🤍🌸 Need A Loyal Person 🌸🤍🫶",
    "😊💗🌷 Need Your Smile 🌷💗😊",
    "😌🤍🌸 Need Peace Of Mind 🌸🤍😌",
    "🥹💌🌷 Need You Forever 🌷💌🥹",
    "🥺💖🌸 Need True Feelings 🌸💖🥺",
    "🤍🫶🌷 Need A Honest Love 🌷🫶🤍",
    "🫂🥺🌸 Need Your Hug 🌸🥺🫂",
    "😔💬🌷 Need Someone To Talk 🌷💬😔",
    "🥺💔🌸 Need Love Not Lies 🌸💔🥺",
    "😽💗🌷 Need Your Attention 🌷💗😽",
    "🥹🫶🌸 Need A Safe Place 🌸🫶🥹",
    "🤝💕🌷 Need Your Hand 🌷💕🤝",
    "🥺🤍🌸 Need True Care 🌸🤍🥺",
    "😘🌷💗 Need You In My Life 💗🌷😘",
    "🥹🫶🌸 Need Someone Who Understands 🌸🫶🥹",
    "🥺💖🌷 Need Love Without Reason 🌷💖🥺",
    "🎧😽🌸 Need Your Voice 🌸😽🎧",
    "🫂💗🌷 Need A Warm Hug 🌷💗🫂",
    "🥹❤️🌸 Need True Love Only 🌸❤️🥹",
    "😘🌷🫶 Need Your Presence 🫶🌷😘",
    "🥺💕🌸 Need Someone To Love Me 🌸💕🥺",
    "🫶🥹🌷 Need Your Support 🌷🥹🫶",
    "💌🤍🌸 Need A Real Relation 🌸🤍💌",
    "🥺🫶🌷 Need Your Loyalty 🌷🫶🥺",
    "😽🍯🌸 Need A Sweet Love 🌸🍯😽",
    "🌷💗🥹 Need You Every Day 🥹💗🌷",
    "🥺🤝🌸 Need True Partner 🌸🤝🥺",
    "🥹💕🌷 Need Your Kindness 🌷💕🥹",
    "❤️‍🩹🫶🌸 Need Love That Heals 🌸🫶❤️‍🩹",
    "⏰😽🌷 Need Your Time 🌷😽⏰",
    "🤍🥺🌸 Need A Pure Heart 🌸🥺🤍",
    "🔐💗🌷 Need Your Trust 🌷💗🔐",
    "🥹🫶🌸 Need Someone To Care 🌸🫶🥹",
    "🔥🥺🌷 Need Your Warmth 🌷🥺🔥",
    "🥺🚫💔 Need Love Not Game 💔🚫🥺",
    "💌🥹🌷 Need Your Forever Promise 🌷🥹💌",
    "🫶💗🌸 Need A Loving Soul 🌸💗🫶",
    "👀😽🌷 Need Your Eyes 🌷😽👀",
    "🔗🥺🌸 Need True Connection 🌸🥺🔗",
    "🫂💗🌷 Need Your Comfort 🌷💗🫂",
    "🥹🏡🌸 Need Someone To Stay 🌸🏡🥹",
    "🍭😽🌷 Need Your Soft Love 🌷😽🍭",
    "🤍🔗🌸 Need A Genuine Bond 🌸🔗🤍",
    "🥺💌🌷 Need You Not Others 🌷💌🥺",
    "🏡💗🌸 Need Love That Stays 🌸💗🏡",
    "🌞😽🌷 Need Your Good Morning 🌷😽🌞",
    "🌿🤍🌸 Need A Healthy Love 🌸🤍🌿",
    "🌙🥺🌷 Need Your Good Night 🌷🥺🌙",
    "🥹🫶🌸 Need Someone Who Chooses Me 🌸🫶🥹",
    "🤍🥺🌷 Need Your Honesty 🌷🥺🤍",
    "🥺💗🌸 Need Love Without Condition 🌸💗🥺",
    "💬😽🌷 Need Your Sweet Talk 🌷😽💬",
    "😌🤍🌸 Need A Calm Love 🌸🤍😌",
    "🥺🫂🌷 Need Your Shoulder To Cry 🌷🫂🥺",
    "🥹🫶🌸 Need Someone To Hold Me 🌸🫶🥹",
    "⏳💗🌷 Need Your Patience 🌷💗⏳",
    "🏡🥺🌸 Need Love That Feels Home 🌸🥺🏡",
    "😊💗🌷 Need Your Smile Everyday 🌷💗😊",
    "🤝🤍🌸 Need A True Friendship 🌸🤍🤝",
    "🥺💌🌷 Need Your Love Again 🌷💌🥺",
    "🥹💗🌸 Need Someone To Miss Me 🌸💗🥹",
    "💓😽🌷 Need Your Heartbeat 🌷😽💓",
    "🥺🌷💗 Need Love Like Yours 💗🌷🥺",
    "🥹❤️🌷 Need Only True Love 🌷❤️🥹"
  ],

  onChat: async function ({ api, event }) {
    const bodyRaw = (event.body || "").trim();
    if (!bodyRaw) return;
    const body = bodyRaw.toLowerCase();
    if (global.rayhanSystem && global.rayhanSystem.offList && global.rayhanSystem.offList.includes("merai_janu")) return;
    if (global.rayhanSystem && global.rayhanSystem.allOff === true) return;
    if (String(event.senderID) === String(api.getCurrentUserID())) return;

    const triggers = ["bot", "baby", "janu", "mim", "jui", "jan", "jaan", "babu", "sona"];
    const firstWord = body.split(" ")[0];

    if (triggers.includes(body)) {
      const line = this.LINES[Math.floor(Math.random() * this.LINES.length)];
      return api.sendMessage("🥺 Janu bolso? 🥺\n\n" + line, event.threadID, event.messageID);
    }

    if (triggers.includes(firstWord) && bodyRaw.length > firstWord.length) {
      const query = bodyRaw.slice(firstWord.length).trim();
      try {
        const res = await axios.get(baseApiUrl, { params: { text: query, senderID: event.senderID }, timeout: 10000 });
        let reply = res.data?.reply || res.data?.response || "বলো জান, শুনতেছি 🥰";
        return api.sendMessage(reply, event.threadID, event.messageID);
      } catch (e) {
        const line = this.LINES[Math.floor(Math.random() * this.LINES.length)];
        return api.sendMessage("🥺 Janu bolso? 🥺\n\n" + line, event.threadID, event.messageID);
      }
    }
  },

  onStart: async function ({ api, event, args }) {
    if (args && args.length > 0) {
      const query = args.join(" ");
      try {
        const res = await axios.get(baseApiUrl, { params: { text: query, senderID: event.senderID }, timeout: 10000 });
        let reply = res.data?.reply || res.data?.response || "বলো জান 🥰";
        return api.sendMessage(reply, event.threadID, event.messageID);
      } catch (e) {}
    }
    const line = this.LINES[Math.floor(Math.random() * this.LINES.length)];
    return api.sendMessage(line, event.threadID, event.messageID);
  }
};
