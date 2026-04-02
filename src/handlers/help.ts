import { BotContext } from "../types/bot-types";

export async function HelpHandler(ctx: BotContext) {
    await ctx.reply(`Wellcome to the chat bot!
        
        /start - start to work
        /ai - ask the question
        /test - згенерувати тест за темою
        `);
}
