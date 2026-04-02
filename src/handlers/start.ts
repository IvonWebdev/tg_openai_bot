import { BotContext } from "../types/bot-types";
import { Keyboard } from "grammy";

import { Hears } from '../const/hears';

const keyboard = new Keyboard()
    .text(Hears.AI_HELPER)
    .text(Hears.TEST_GENERATOR)
    .text(Hears.HELP)
    .resized()
    .persistent()

export async function startHandler(ctx: BotContext) {
    const userName = ctx.from?.first_name ?? 'Friend'
    await ctx.reply(`Hello, ${userName}! 
        
        Wellcome to the chat bot!
        
        /start - start to work
        /ai - ask the question
        `, { reply_markup: keyboard });
}
