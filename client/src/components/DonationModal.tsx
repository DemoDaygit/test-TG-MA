import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Heart, Loader2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { showTelegramAlert, triggerHapticFeedback } from '@/lib/telegram';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const PRESET_AMOUNTS = [1, 5, 10, 50, 100];

export function DonationModal({ isOpen, onClose, onSuccess }: DonationModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const createDonation = trpc.donations.create.useMutation();

  const finalAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  const handleDonate = async () => {
    if (finalAmount <= 0) {
      await showTelegramAlert('Please select or enter a valid amount');
      return;
    }

    setIsProcessing(true);
    triggerHapticFeedback('impact', 'medium');

    try {
      // In a real implementation, you would:
      // 1. Call Telegram's payment API
      // 2. Get payment confirmation
      // 3. Then call the backend to record the donation

      // For now, we'll simulate a successful payment
      const chargeId = `charge_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      await createDonation.mutateAsync({
        amount: finalAmount,
        telegramPaymentChargeId: chargeId,
        message: message || undefined,
      });

      triggerHapticFeedback('notification', 'success');
      await showTelegramAlert(`Thank you for your donation of ${finalAmount} Stars! 🙏`);

      // Reset form
      setSelectedAmount(null);
      setCustomAmount('');
      setMessage('');
      onClose();
      onSuccess?.();
    } catch (error) {
      triggerHapticFeedback('notification', 'error');
      await showTelegramAlert(`Donation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            Support Us with a Donation
          </DialogTitle>
          <DialogDescription>
            Help us continue our mission by making a donation using Telegram Stars
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Preset amounts */}
          <div>
            <label className="text-sm font-medium mb-2 block">Quick amounts (Telegram Stars)</label>
            <div className="grid grid-cols-5 gap-2">
              {PRESET_AMOUNTS.map((amount) => (
                <Button
                  key={amount}
                  variant={selectedAmount === amount ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount('');
                    triggerHapticFeedback('selection');
                  }}
                  className="w-full"
                >
                  {amount}⭐
                </Button>
              ))}
            </div>
          </div>

          {/* Custom amount */}
          <div>
            <label htmlFor="customAmount" className="text-sm font-medium mb-2 block">
              Custom amount
            </label>
            <Input
              id="customAmount"
              type="number"
              min="1"
              placeholder="Enter custom amount"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
              disabled={isProcessing}
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="text-sm font-medium mb-2 block">
              Message (optional)
            </label>
            <Textarea
              id="message"
              placeholder="Leave a message of support..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isProcessing}
              rows={3}
            />
          </div>

          {/* Display selected amount */}
          {finalAmount > 0 && (
            <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded-lg">
              <p className="text-sm text-center">
                You will donate <span className="font-bold text-lg">{finalAmount}⭐</span>
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDonate}
              disabled={finalAmount <= 0 || isProcessing}
              className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4 mr-2" />
                  Donate {finalAmount > 0 ? `${finalAmount}⭐` : ''}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
