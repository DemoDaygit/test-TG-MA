import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createDonation, getUserDonationStats, getAllDonations } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  donations: router({
    create: protectedProcedure
      .input(z.object({
        amount: z.number().positive(),
        telegramPaymentChargeId: z.string(),
        message: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await createDonation({
          userId: ctx.user.id,
          amount: input.amount,
          telegramPaymentChargeId: input.telegramPaymentChargeId,
          message: input.message,
          status: 'completed',
        });
        return { success: true };
      }),

    getStats: protectedProcedure
      .query(async ({ ctx }) => {
        return getUserDonationStats(ctx.user.id);
      }),

    getAll: protectedProcedure
      .input(z.object({
        limit: z.number().default(50),
        offset: z.number().default(0),
      }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new Error('Unauthorized');
        }
        return getAllDonations(input.limit, input.offset);
      }),
  }),
});

export type AppRouter = typeof appRouter;
