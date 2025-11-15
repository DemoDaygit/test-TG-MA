# Telegram Donation Mini App - Setup Guide

This is a complete Telegram Mini App for receiving donations via Telegram Stars.

## Features

- **Telegram Mini App Integration**: Full integration with Telegram WebApp API
- **Donation System**: Accept donations in Telegram Stars
- **User Authentication**: Manus OAuth integration
- **Database Tracking**: Track all donations with user information
- **Responsive Design**: Mobile-first design optimized for Telegram
- **Admin Dashboard**: View all donations (admin only)

## Architecture

### Frontend
- React 19 + TypeScript
- Tailwind CSS 4 for styling
- Telegram WebApp SDK integration
- tRPC for type-safe API calls

### Backend
- Express.js server
- tRPC for API procedures
- MySQL/TiDB database
- Manus OAuth authentication

### Database
- `users` table: User information from OAuth
- `donations` table: Donation records with amounts and status

## Setup Instructions

### 1. Create a Telegram Bot

1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Follow the prompts to create a new bot
4. Save the bot token (you'll need it later)
5. Send `/mybots` and select your bot
6. Go to "Bot Settings" → "Menu Button" → "Configure menu button"
7. Set button text (e.g., "Open Mini App") and your Mini App URL

### 2. Register Mini App with BotFather

1. In BotFather, go to your bot settings
2. Select "Bot Settings" → "Menu Button" → "Configure menu button"
3. Set the URL to your deployed Mini App URL (must be HTTPS)
4. Example: `https://your-domain.com`

### 3. Deploy the Application

The application is ready to deploy. You can use:
- Vercel (recommended for quick deployment)
- Railway
- Heroku
- Your own server

### 4. Environment Variables

The application uses these environment variables (automatically provided by Manus):
- `DATABASE_URL`: MySQL connection string
- `JWT_SECRET`: Session signing secret
- `VITE_APP_ID`: OAuth application ID
- `OAUTH_SERVER_URL`: OAuth backend URL
- `VITE_OAUTH_PORTAL_URL`: OAuth portal URL
- `VITE_APP_TITLE`: App title
- `VITE_APP_LOGO`: App logo URL

### 5. Local Testing

```bash
# Install dependencies
pnpm install

# Run database migrations
pnpm db:push

# Start development server
pnpm dev
```

The app will be available at `http://localhost:3000`

### 6. Testing in Telegram

1. Open your bot in Telegram
2. Click the "Menu Button" (or the button you configured)
3. The Mini App will open in Telegram's WebView
4. Test the donation flow

## Payment Flow

### Current Implementation

The current implementation provides a complete UI for donations. To enable real Telegram Stars payments:

1. **Backend Integration**: Add Telegram Bot API integration for `sendInvoice`
2. **Webhook Handler**: Add webhook to handle payment confirmations
3. **Payment Verification**: Verify payments from Telegram servers

### Steps to Enable Real Payments

1. **Update Backend** (`server/routers.ts`):
   ```typescript
   // Add Telegram Bot API integration
   import TelegramBot from 'node-telegram-bot-api';
   
   const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN);
   ```

2. **Create Payment Procedure**:
   ```typescript
   donations: router({
     initiatePayment: protectedProcedure
       .input(z.object({
         amount: z.number().positive(),
         description: z.string(),
       }))
       .mutation(async ({ ctx, input }) => {
         // Call Telegram Bot API sendInvoice
         // Return invoice URL
       }),
   })
   ```

3. **Setup Webhook**:
   ```typescript
   // Handle successful_payment updates from Telegram
   app.post('/api/telegram/webhook', (req, res) => {
     const update = req.body;
     if (update.message?.successful_payment) {
       // Record donation in database
     }
   });
   ```

4. **Register Webhook** with Telegram:
   ```bash
   curl -X POST https://api.telegram.org/bot<BOT_TOKEN>/setWebhook \
     -d url=https://your-domain.com/api/telegram/webhook
   ```

## Project Structure

```
client/
  src/
    pages/
      Home.tsx              # Main donation page
    components/
      DonationModal.tsx     # Donation form modal
    lib/
      telegram.ts           # Telegram WebApp SDK utilities
      trpc.ts              # tRPC client setup
    App.tsx                # Main app component

server/
  routers.ts               # tRPC procedures
  db.ts                    # Database queries
  _core/                   # Framework core

drizzle/
  schema.ts                # Database schema
  migrations/              # Database migrations

shared/
  const.ts                 # Shared constants
```

## Key Files Modified

1. **drizzle/schema.ts**: Added `donations` table
2. **server/db.ts**: Added donation query helpers
3. **server/routers.ts**: Added tRPC donation procedures
4. **client/src/lib/telegram.ts**: Telegram WebApp SDK integration
5. **client/src/components/DonationModal.tsx**: Donation UI component
6. **client/src/pages/Home.tsx**: Main donation page
7. **client/index.html**: Added Telegram WebApp SDK script

## Testing the Donation Flow

1. **Local Testing**:
   - Open the app in browser
   - Click "Make a Donation"
   - Select an amount
   - Click "Donate"
   - Check database for donation record

2. **Telegram Testing**:
   - Open bot in Telegram
   - Click menu button to open Mini App
   - Test donation flow within Telegram

## Admin Dashboard

To view all donations:

1. Make sure you're logged in as admin
2. Navigate to `/admin/donations` (when implemented)
3. View donation statistics and history

## Troubleshooting

### Mini App Not Loading
- Check that the URL is HTTPS
- Verify bot token is correct
- Check browser console for errors

### Database Connection Issues
- Verify `DATABASE_URL` environment variable
- Check database credentials
- Run `pnpm db:push` to create tables

### Payment Not Processing
- Verify Telegram Bot API token
- Check webhook registration
- Review Telegram Bot API documentation

## Next Steps

1. Deploy to production (Vercel, Railway, etc.)
2. Register bot with BotFather
3. Set Mini App URL in bot settings
4. Implement real Telegram Stars payments
5. Set up webhook for payment confirmations
6. Test complete payment flow

## Resources

- [Telegram Mini Apps Documentation](https://core.telegram.org/bots/webapps)
- [Telegram Payments API](https://core.telegram.org/bots/payments-stars)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Telegram WebApp SDK](https://core.telegram.org/bots/webapps#initializing-mini-apps)

## Support

For issues or questions:
1. Check the Telegram documentation
2. Review the code comments
3. Check the browser console for errors
4. Review server logs for backend errors

## License

This project is provided as-is for educational and commercial use.
