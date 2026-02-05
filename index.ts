import { Telegraf, Markup } from 'telegraf';
import mineflayer from 'mineflayer';
import express from 'express';

const app = express();
app.get('/', (_, res) => res.send('🦾 Carlo System is Online!'));
app.listen(process.env.PORT || 5000);

const bot = new Telegraf(process.env.BOT_TOKEN!);
const MY_ID = Number(process.env.MY_ID); 

let activeBots: { [key: string]: any } = {};

bot.on('text', async (ctx) => {
    if (ctx.from.id !== MY_ID) return;
    const text = ctx.message.text.trim();
    const [host, portStr] = text.split(':');
    const port = portStr ? parseInt(portStr) : 25565;

    if (host.includes('.aternos.me')) {
        const botKey = ${host}:${port};
        ctx.reply(`⏳ جاري دخول كارلو إلى ${botKey}...`);
        const mcBot = mineflayer.createBot({ host, port, username: 'Carlo_Worker', version: false });
        activeBots[botKey] = mcBot;
        mcBot.on('spawn', () => {
            ctx.reply(`✅ كارلو في السيرفر!`, Markup.inlineKeyboard([[Markup.button.callback('🛑 إيقاف', `stop_${botKey}`)]]));
        });
    }
});

bot.action(/stop_(.+)/, (ctx) => {
    const botKey = ctx.match[1];
    if (activeBots[botKey]) {
        activeBots[botKey].quit();
        delete activeBots[botKey];
        ctx.editMessageText(`🛑 تم إيقاف البوت: ${botKey}`);
    }
});

bot.launch();
