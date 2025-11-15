import { useEffect, useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Gift, Users, TrendingUp } from 'lucide-react';
import { DonationModal } from '@/components/DonationModal';
import { trpc } from '@/lib/trpc';
import { initTelegramWebApp, getTelegramUser } from '@/lib/telegram';

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [telegramUser, setTelegramUser] = useState<any>(null);

  // Initialize Telegram WebApp
  useEffect(() => {
    initTelegramWebApp();
    const tgUser = getTelegramUser();
    setTelegramUser(tgUser);
  }, []);

  // Get donation statistics
  const { data: stats } = trpc.donations.getStats.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const handleDonationSuccess = () => {
    // Refetch stats after successful donation
    trpc.useUtils().donations.getStats.invalidate();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">💝 Support Our Mission</h1>
          <p className="text-indigo-100">
            Help us continue creating amazing content by supporting with Telegram Stars
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-4 pb-20">
        {/* Welcome Section */}
        <Card className="mb-6 mt-6 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-red-500" />
              Welcome to Our Donation Platform
            </CardTitle>
            <CardDescription>
              {telegramUser?.first_name ? `Hi ${telegramUser.first_name}!` : 'Welcome!'} Your support means everything to us.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              This is a simple and secure way to support our work using Telegram Stars. Every donation helps us continue our mission and improve our services.
            </p>
            <Button
              onClick={() => setIsDonationModalOpen(true)}
              size="lg"
              className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold"
            >
              <Heart className="w-5 h-5 mr-2" />
              Make a Donation
            </Button>
          </CardContent>
        </Card>

        {/* Statistics */}
        {isAuthenticated && stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <Gift className="w-4 h-4" />
                  Your Total Donations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-indigo-600">
                  {stats.totalAmount}⭐
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  {stats.totalCount} donation{stats.totalCount !== 1 ? 's' : ''}
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Community Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-green-600">
                  {stats.totalCount > 0 ? '✓' : '○'}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  {stats.totalCount > 0 ? 'You are a supporter!' : 'Be our first supporter!'}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Features */}
        <Card className="border-0 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Why Support Us?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-2xl">🚀</span>
                <div>
                  <p className="font-semibold">Continuous Improvement</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Your support helps us develop new features and improve existing ones</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🔒</span>
                <div>
                  <p className="font-semibold">Secure & Private</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">All transactions are secure and processed through Telegram</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <p className="font-semibold">Instant Processing</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Your donation is processed instantly with no hidden fees</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">❤️</span>
                <div>
                  <p className="font-semibold">Community Driven</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Be part of a community that supports meaningful projects</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="border-0 shadow-lg bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950 dark:to-blue-950">
          <CardHeader>
            <CardTitle>Ready to Make a Difference?</CardTitle>
            <CardDescription>
              Every star counts. Choose an amount and support us today!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={() => setIsDonationModalOpen(true)}
              size="lg"
              className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700"
            >
              <Heart className="w-5 h-5 mr-2" />
              Donate Now
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Donation Modal */}
      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        onSuccess={handleDonationSuccess}
      />
    </div>
  );
}
