import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';

interface Plan {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
  isActive: boolean;
  billingPeriod: string;
}

async function getPlans(): Promise<Plan[]> {
  try {
    const data = await api.billing.getPlans();
    return data || [];
  } catch (error) {
    console.error('Failed to fetch plans:', error);
    return [];
  }
}

export default async function PricingSection(): Promise<React.JSX.Element> {
  const plans = await getPlans();

  return (
    <section id="pricing" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0f0f0f] mb-4">
            Harga Sederhana dan Transparan
          </h2>
          <p className="text-xl text-gray-600">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda
          </p>
        </div>

        <div className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0">
          {plans.length === 0 ? (
            <div className="flex-none w-full lg:col-span-4 text-center py-12">
              <p className="text-gray-500">Unable to load pricing plans</p>
            </div>
          ) : (
            plans.map((plan: Plan, index: number) => (
              <div
                key={index}
                className={`flex-none w-[280px] lg:w-auto snap-center p-8 rounded-2xl border relative ${
                  plan.popular
                    ? 'border-[#1877F2] bg-blue-gradient'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-[#1877F2] text-sm font-bold rounded-full">
                    Paling Populer
                  </div>
                )}
                <h3
                  className={`text-xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-[#0f0f0f]'}`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span
                    className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-[#0f0f0f]'}`}
                  >
                    {plan.priceDisplay}
                  </span>
                  <span
                    className={
                      plan.popular ? 'text-gray-400' : 'text-gray-500'
                    }
                  >
                    /bulan
                  </span>
                </div>
                <p
                  className={`mb-6 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}
                >
                  {plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <svg
                        className={`w-5 h-5 ${plan.popular ? 'text-[#1877F2]' : 'text-[#1877F2]'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span
                        className={
                          plan.popular ? 'text-gray-300' : 'text-gray-600'
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/register">
                  <Button
                    className={`w-full py-3 font-bold rounded-xl ${
                      plan.popular
                        ? 'bg-[#1877F2] text-white hover:bg-[#0d5bbd]'
                        : 'bg-[#0f0f0f] text-white hover:bg-gray-800'
                    }`}
                  >
                    {plan.price === 0 ? 'Daftar Gratis' : plan.cta}
                  </Button>
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
