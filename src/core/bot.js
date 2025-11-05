const { Telegraf } = require("telegraf");
const mongoose = require("mongoose");
const User = require("../models/userModel");
require("dotenv").config();

const bot = new Telegraf(process.env.BOT_TOKEN);

mongoose
  .connect(process.env.DB_URI)
  .then(() => console.log("DB connected..."))
  .catch((err) => console.log("DB error", err));

bot.start(async (ctx) => {
  const chatMember = await ctx.telegram.getChatMember(
    "@birhaftadabirkitobmutolaasi",
    ctx.from.id
  );
  console.log(chatMember.status);
  try {
    const isExists = await User.findOne({ chatId: ctx.from.id });
    if (!isExists) {
      await User.create({
        chatId: ctx.from.id,
        firstName: ctx.from.first_name,
        username: ctx.from.username,
      });
    }
    if (chatMember.status === "member") {
      ctx.replyWithHTML(
        `Assalomu alaykum, <a href='tg://user?id=${ctx.from.id}'>${ctx.from.first_name}</a>\n<b>Welcome to the bot</b>`
      );
    } else if (
      chatMember.status === "administrator" ||
      chatMember.status === "creator"
    ) {
      ctx.replyWithHTML(`Xush kelibsiz admin`);
    } else {
      ctx.replyWithHTML(
        `Assalomu alaykum\nBotdan to'liq foydalanish uchun loyiha kanaliga obuna bo'lishingiz talab qilinadi ⚠️`,
        {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "Kanalga obuna bo'lish",
                  url: "https://t.me/birhaftadabirkitobmutolaasi",
                },
              ],
            ],
          },
        }
      );
    }
  } catch (err) {
    console.error(err);
  }
});

bot.launch(() => {
  console.log("Bot started...");
  bot.telegram.sendMessage(5511267540, `Bot started...\n/start`);
});
