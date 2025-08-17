import {Markup, Telegraf} from 'telegraf'

const bot = new Telegraf('');
const luck_win = 0.5;

function bot_start(ctx) {
    ctx.reply("Привет! Это бот для подброса монетки!\nВыберите ОРЛА либо РЕШКУ", Markup.keyboard([
        "Орел",
        "Решка"
    ]).resize());
};

bot.start(bot_start);


bot.hears(["Орел", "Решка"], (ctx) => {
    const win_check = Math.random();
    if (win_check < luck_win) {
        ctx.reply(`Вы проиграли!`, Markup.keyboard([
            "Сыграть еще раз"
        ]));
    } else {
        ctx.reply('Вы выиграли!');
        console.log(`Победил ${ctx.from.first_name}\n Его айди ${ctx.from.id}`);
    }
})

bot.hears("Сыграть еще раз", (ctx) => {
    bot_start(ctx);
});

try {
bot.launch(console.log("Launched"));
} catch (error) {
    console.log(`Ошибка: ${error}`);
}