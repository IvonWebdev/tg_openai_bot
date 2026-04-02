import { BotContext } from "../types/bot-types";
import { askDeepSeek } from "../services/ai";
import { markdownToHtml } from '../lib/formatMarkdown';

export async function AiAnswerQuestionHandler(ctx: BotContext, next: () => Promise<void>) {

    const question = ctx.message!.text;

    if (!ctx.session.waitingForAI) {
        return next();
    }

    if (!question) {
        return next();
    }

    ctx.session.waitingForAI = false;

    const thinkingMessage = await ctx.reply('Let me think a minute ...');

    const safeDelete = () => {
        ctx.api.deleteMessage(ctx.chat!.id, thinkingMessage.message_id);
    }

    try {
        const answer = await askDeepSeek(question);
        await ctx.reply(markdownToHtml(answer), { parse_mode: 'HTML' });
    } catch (error) {
        console.log('Error: ', error);
        await ctx.reply('Something happened... try once more latter');
    } finally {
        safeDelete();
    }
}