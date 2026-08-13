import { FormEvent, useState } from 'react';
import {
  X,
  Mail,
  User,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { supabase } from '../supabase';

interface ResumeAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified: (name: string, email: string) => void;
}

type Step = 'details' | 'otp';

export default function ResumeAccessModal({
  isOpen,
  onClose,
  onVerified,
}: ResumeAccessModalProps) {
  const [step, setStep] = useState<Step>('details');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const resetModal = () => {
    setStep('details');
    setOtp('');
    setError('');
    setSuccessMessage('');
    setLoading(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  // STEP 1: SEND OTP
  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setError('Please enter your name and email address.');
      return;
    }

    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: trimmedEmail,
        options: {
          shouldCreateUser: true,
          data: {
            full_name: trimmedName,
          },
        },
      });

      if (otpError) {
        setError(otpError.message);
        return;
      }

      setStep('otp');

      setSuccessMessage(
        `A 6-digit verification code has been sent to ${trimmedEmail}.`
      );
    } catch (err) {
      console.error(err);

      setError(
        'Unable to send the verification code. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: VERIFY OTP
  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedOtp = otp.trim();

    if (trimmedOtp.length !== 6) {
      setError('Please enter the 6-digit verification code.');
      return;
    }

    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const { error: verifyError } =
        await supabase.auth.verifyOtp({
          email: email.trim(),
          token: trimmedOtp,
          type: 'email',
        });

      if (verifyError) {
        setError(verifyError.message);
        return;
      }

      // OTP verification successful
      onVerified(name.trim(), email.trim());
    } catch (err) {
      console.error(err);

      setError(
        'Verification failed. Please check the code and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOtp = async () => {
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const { error: resendError } =
        await supabase.auth.signInWithOtp({
          email: email.trim(),
          options: {
            shouldCreateUser: true,
            data: {
              full_name: name.trim(),
            },
          },
        });

      if (resendError) {
        setError(resendError.message);
        return;
      }

      setSuccessMessage(
        'A new verification code has been sent.'
      );
    } catch (err) {
      console.error(err);

      setError(
        'Unable to resend the code. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // GO BACK TO DETAILS
  const handleBack = () => {
    setStep('details');
    setOtp('');
    setError('');
    setSuccessMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-access-title"
    >
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* MODAL */}
      <div className="relative w-full max-w-md rounded-2xl border border-blue-500/20 bg-[#0d1526] shadow-2xl shadow-blue-900/20">

        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
          aria-label="Close resume access"
        >
          <X size={18} />
        </button>

        <div className="p-6 sm:p-8">

          {/* ============================= */}
          {/* STEP 1 - NAME + EMAIL */}
          {/* ============================= */}

          {step === 'details' && (
            <>
              <div className="mb-6">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
                  <Mail
                    size={20}
                    className="text-blue-400"
                  />
                </div>

                <h2
                  id="resume-access-title"
                  className="text-2xl font-bold text-white"
                >
                  Resume Access
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Enter your name and email address. We'll
                  send you a verification code before you can
                  download my resume.
                </p>

              </div>

              <form
                onSubmit={handleSendOtp}
                className="space-y-5"
              >

                {/* NAME */}

                <div>

                  <label
                    htmlFor="resume-name"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Full Name
                  </label>

                  <div className="relative">

                    <User
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                      id="resume-name"
                      type="text"
                      value={name}
                      onChange={(e) =>
                        setName(e.target.value)
                      }
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      disabled={loading}
                      className="w-full rounded-lg border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-blue-500/50 focus:bg-white/[0.07] disabled:cursor-not-allowed disabled:opacity-60"
                    />

                  </div>

                </div>

                {/* EMAIL */}

                <div>

                  <label
                    htmlFor="resume-email"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>

                  <div className="relative">

                    <Mail
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                      id="resume-email"
                      type="email"
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      disabled={loading}
                      className="w-full rounded-lg border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-blue-500/50 focus:bg-white/[0.07] disabled:cursor-not-allowed disabled:opacity-60"
                    />

                  </div>

                </div>

                {/* ERROR */}

                {error && (
                  <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                {/* SEND OTP */}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Sending...' : 'Send OTP'}

                  {!loading && (
                    <ArrowRight size={16} />
                  )}
                </button>

              </form>

              <p className="mt-5 text-center text-xs text-slate-600">
                Your email will only be used to verify
                resume access.
              </p>
            </>
          )}

          {/* ============================= */}
          {/* STEP 2 - OTP */}
          {/* ============================= */}

          {step === 'otp' && (
            <>
              <div className="mb-6">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10">
                  <ShieldCheck
                    size={20}
                    className="text-green-400"
                  />
                </div>

                <h2
                  id="resume-access-title"
                  className="text-2xl font-bold text-white"
                >
                  Verify Your Email
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Enter the 6-digit code we sent to:
                </p>

                <p className="mt-1 break-all text-sm font-medium text-blue-400">
                  {email}
                </p>

              </div>

              <form
                onSubmit={handleVerifyOtp}
                className="space-y-5"
              >

                {/* OTP INPUT */}

                <div>

                  <label
                    htmlFor="resume-otp"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Verification Code
                  </label>

                  <input
                    id="resume-otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={otp}
                    onChange={(e) =>
                      setOtp(
                        e.target.value.replace(/\D/g, '')
                      )
                    }
                    placeholder="000000"
                    autoFocus
                    disabled={loading}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-4 text-center text-2xl font-semibold tracking-[0.5em] text-white outline-none transition-all placeholder:text-slate-600 focus:border-blue-500/50 focus:bg-white/[0.07] disabled:cursor-not-allowed disabled:opacity-60"
                  />

                </div>

                {/* SUCCESS MESSAGE */}

                {successMessage && (
                  <div className="rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
                    {successMessage}
                  </div>
                )}

                {/* ERROR MESSAGE */}

                {error && (
                  <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                {/* VERIFY BUTTON */}

                <button
                  type="submit"
                  disabled={
                    loading || otp.length !== 6
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? 'Verifying...'
                    : 'Verify & Continue'}

                  {!loading && (
                    <ArrowRight size={16} />
                  )}
                </button>

              </form>

              {/* BOTTOM BUTTONS */}

              <div className="mt-5 flex items-center justify-between">

                <button
                  type="button"
                  onClick={handleBack}
                  disabled={loading}
                  className="flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-white disabled:opacity-50"
                >
                  <ArrowLeft size={13} />
                  Change email
                </button>

                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={loading}
                  className="text-xs text-blue-400 transition-colors hover:text-blue-300 disabled:opacity-50"
                >
                  Resend OTP
                </button>

              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}