// INSTALL v2.2.0 - CLEAN - JUI BOT - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴
const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");
const vm = require("vm");

const TOP = "╔═══════════════════╗";
const BOTTOM = "╚═══════════════════╝";
const frame = (text) => `${TOP}\n${text}\n${BOTTOM}`;
const OWNER_CREDIT = "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴";
const creditFrame = () => frame(OWNER_CREDIT);

module.exports.config = {
  name: "install",
  version: "2.2.0",
  hasPermssion: 2,
  credits: "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴",
  usePrefix: true,
  description: "Install/Overwrite JS file + Auto Reload + Permission Lock - JUI BOT",
  commandCategory: "utility",
  usages: "[file name] [link/code]",
  cooldowns: 5
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageID, senderID } = event;

  // ===== PERMISSION LOCK - শুধু বস পারবে =====
  // config.json এর ADMINBOT / OPERATOR থেকে নিবে, জুয়েলের আইডি আর নাই
  const ALLOWED_USERS = [].concat(global.config.ADMINBOT || [], global.config.OPERATOR || []).map(String);
  if (!ALLOWED_USERS.includes(String(senderID))) {
    return api.sendMessage(
      `❌ তুমি এই কমান্ড ব্যবহার করতে পারবা না!\n\n${creditFrame()}\n👑 শুধু বস 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴 পারবে!`,
      threadID, messageID
    );
  }

  const fileName = (args[0] || "").replace(/\.js$/i, "").replace(/[^\w\-]/g, "");
  if (!fileName) {
    return api.sendMessage(
      `${frame("📦 INSTALL - JUI BOT")}\n\nব্যবহার:\n• ফাইলে রিপ্লাই দিয়ে: .install <নাম>\n• লিংক দিয়ে: .install <নাম> <link>\n• কোড দিয়ে: .install <নাম> <code>\n\nউদাহরণ:\n.install caption\n.install monvalo https://.../monvalo.js\n\n${creditFrame()}`,
      threadID, messageID
    );
  }

  let code = null;
  let source = "";

  try {
    // 1. রিপ্লাই করা ফাইল থেকে
    if (event.messageReply && event.messageReply.attachments && event.messageReply.attachments[0]) {
      const url = event.messageReply.attachments[0].url;
      const res = await axios.get(url, { responseType: "arraybuffer", timeout: 20000 });
      code = res.data.toString("utf8");
      source = "Reply File";
    }
    // 2. একই মেসেজে ফাইল থাকলে
    else if (event.attachments && event.attachments[0]) {
      const url = event.attachments[0].url;
      const res = await axios.get(url, { responseType: "arraybuffer", timeout: 20000 });
      code = res.data.toString("utf8");
      source = "Attachment";
    }
    // 3. লিংক দিলে
    else if (args[1] && args[1].startsWith("http")) {
      const res = await axios.get(args[1], { responseType: "arraybuffer", timeout: 20000 });
      code = res.data.toString("utf8");
      source = "Link";
    }
    // 4. কোড সরাসরি দিলে
    else if (args[1]) {
      code = args.slice(1).join(" ");
      source = "Direct Code";
    }

    if (!code) {
      return api.sendMessage("❌ কোনো ফাইল / লিংক / কোড পাই নাই বস!\n\nফাইলে রিপ্লাই দিয়ে .install লিখো।", threadID, messageID);
    }

    if (!code.includes("module.exports")) {
      return api.sendMessage("❌ এটা সঠিক .js ফাইল না! ভিতরে module.exports নাই।", threadID, messageID);
    }

    // ===== Syntax Check - ভুল কোড বসবে না =====
    try {
      new vm.Script(code, { filename: fileName + ".js" });
    } catch (e) {
      return api.sendMessage(`❌ কোডে ভুল আছে বস!\n${e.message}`, threadID, messageID);
    }

    const filePath = path.join(__dirname, fileName + ".js");
    const existed = fs.existsSync(filePath);
    await fs.writeFile(filePath, code);

    // ===== Auto Reload =====
    let reloadMsg = "⚠️ রিস্টার্ট দিলে চলবে";
    try {
      delete require.cache[require.resolve(filePath)];
      const cmd = require(filePath);
      if (cmd.config && cmd.config.name) {
        global.client.commands.set(cmd.config.name, cmd);
        if (typeof cmd.onLoad === "function") cmd.onLoad({ api });
        reloadMsg = `✅ Auto Reloaded → ${cmd.config.name}`;
      }
    } catch (e) {
      reloadMsg = `⚠️ লোডে ভুল: ${e.message}`;
    }

    return api.sendMessage(
      `${frame("✅ INSTALL SUCCESS - JUI BOT")}\n\n📦 ফাইল: ${fileName}.js\n📂 সোর্স: ${source}\n🔄 আগেরটা ছিলো: ${existed ? "হ্যাঁ (Overwrite)" : "না (New)"}\n${reloadMsg}\n\n👑 ওনার: 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴\n🤖 বট: JUI BOT`,
      threadID, messageID
    );

  } catch (e) {
    return api.sendMessage(`❌ ইনস্টল হয় নাই বস!\nভুল: ${e.message}`, threadID, messageID);
  }
};

// 🔒 Credits Protection
if (module.exports.config.credits !== "𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴") {
  throw new Error("⚠️ Credits পরিবর্তন করা হয়েছে! - 𝚁𝙰𝚈𝙷𝙰𝙽-𝙸𝚂𝙻𝙰𝙼-𝚁𝚄𝙱𝙻𝙴");
  }
