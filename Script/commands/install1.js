const fs = require("fs-extra");
const path = require("path");
const axios = require("axios");

module.exports.config = {
  name: "install1",
  version: "1.0.0",
  hasPermssion: 2,
  credits: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
  description: "Group theke jekono file add kore chalano - JUI BOT",
  commandCategory: "System",
  usages: "[install <name> - reply to file]",
  cooldowns: 2,
  dependencies: { "fs-extra": "", "axios": "" }
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageID, senderID } = event;

  // ===== শুধু অ্যাডমিন পারবে =====
  const admins = [].concat(global.config.ADMINBOT || [], global.config.OPERATOR || []).map(String);
  if (!admins.includes(String(senderID))) {
    return api.sendMessage("❌ এই কমান্ড শুধু বস 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 ব্যবহার করতে পারবে!", threadID, messageID);
  }

  const fileName = (args[0] || "").replace(/\.js$/i, "").replace(/[^\w\-]/g, "");
  if (!fileName) {
    return api.sendMessage(
      "⚠️ ব্যবহার:\n\n1. গ্রুপে একটা .js ফাইল পাঠাও\n2. ঐ ফাইলে রিপ্লাই দিয়ে লিখো:\n.install <নাম>\n\nউদাহরণ:\n.install caption\n.install monvalo\n.install jui",
      threadID, messageID
    );
  }

  // ===== ফাইল কোথা থেকে আসবে? =====
  let fileUrl = null;

  // 1. রিপ্লাই করা মেসেজে ফাইল থাকলে
  if (event.messageReply && event.messageReply.attachments && event.messageReply.attachments.length > 0) {
    fileUrl = event.messageReply.attachments[0].url;
  }
  // 2. একই মেসেজে ফাইল থাকলে
  else if (event.attachments && event.attachments.length > 0) {
    fileUrl = event.attachments[0].url;
  }
  // 3. লিংক দিলে
  else if (args[1] && args[1].startsWith("http")) {
    fileUrl = args[1];
  }

  if (!fileUrl) {
    return api.sendMessage("❌ কোনো ফাইল পাই নাই বস!\n\nফাইলের মেসেজে রিপ্লাই দিয়ে .install লিখো।", threadID, messageID);
  }

  const filePath = path.join(__dirname, fileName + ".js");

  try {
    api.sendMessage(`⏳ ডাউনলোড হচ্ছে... ${fileName}.js`, threadID, messageID);

    // ===== ডাউনলোড =====
    const res = await axios.get(fileUrl, { responseType: "arraybuffer", timeout: 20000 });
    const code = res.data.toString("utf8");

    if (!code.includes("module.exports")) {
      return api.sendMessage("❌ এটা সঠিক .js ফাইল না বস! ভিতরে module.exports নাই।", threadID, messageID);
    }

    // ===== সেভ =====
    await fs.writeFile(filePath, code);

    // ===== লোড করার চেষ্টা =====
    try {
      delete require.cache[require.resolve(filePath)];
      const cmd = require(filePath);
      if (cmd.config && cmd.config.name) {
        global.client.commands.set(cmd.config.name, cmd);
        if (typeof cmd.onLoad === "function") cmd.onLoad({ api });
      }
    } catch (e) {
      return api.sendMessage(`✅ ফাইল সেভ হইছে: ${fileName}.js\n⚠️ কিন্তু লোডে ভুল: ${e.message}\nবট রিস্টার্ট দিলে ঠিক হয়ে যাবে।`, threadID, messageID);
    }

    return api.sendMessage(
      `✅ সফলভাবে ইনস্টল হইছে বস!\n\n📦 ফাইল: ${fileName}.js\n🤖 বট: JUI BOT\n👑 ওনার: 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴\n\nএখন .${fileName} লিখে চালাতে পারবা!`,
      threadID, messageID
    );

  } catch (e) {
    return api.sendMessage(`❌ ইনস্টল হয় নাই বস!\nভুল: ${e.message}`, threadID, messageID);
  }
};

// ===== গ্রুপ থেকে সরাসরি ফাইল পাঠালেও ধরবে =====
module.exports.onChat = async function ({ api, event }) {
  try {
    if (!event.body) return;
    if (event.senderID == api.getCurrentUserID()) return;
    const body = event.body.toLowerCase().trim();
    // .install ছাড়া কিছু করবে না, যাতে ভুলে অন্য ফাইলে রিপ্লাই না যায়
    if (!body.startsWith(".install") && !body.startsWith("install")) return;
  } catch (e) {}
};
