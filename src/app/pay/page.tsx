import React from "react";
import type { Metadata } from "next";
import { portfolioConfig } from "@/config/portfolio.config";
import { CreditCard, DollarSign } from "lucide-react";

export const metadata: Metadata = {
  title: "Payment",
  description: "Payment options and details for " + portfolioConfig.profile.name,
};

export default function PaymentPage() {
  const { contact } = portfolioConfig;
  const { payment } = contact;

  return (
    <div className="site-container py-12 md:py-16">
      <div className="max-w-2xl mx-auto text-left">
        <h1
          className="text-3xl md:text-4xl font-light uppercase tracking-[2px] text-[rgba(26,26,26,0.9)] mb-2"
          style={{ letterSpacing: "2px" }}
        >
          Payment
        </h1>
        <div className="w-12 h-0.5 bg-neutral-300 mt-4 mb-8"></div>

        <p className="text-[16px] text-neutral-600 mb-8 leading-relaxed">
          For consulting, engineering services, or invoice payments, please use one of the following payment channels:
        </p>

        <div className="space-y-4">
          {payment.venmo && (
            <div className="p-6 bg-neutral-50 border border-neutral-200 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  Venmo
                </div>
                <div className="text-lg font-medium text-neutral-900">
                  {payment.venmo}
                </div>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 bg-neutral-200 px-3 py-1">
                Venmo
              </span>
            </div>
          )}

          {payment.zelle && (
            <div className="p-6 bg-neutral-50 border border-neutral-200 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  Zelle
                </div>
                <div className="text-lg font-medium text-neutral-900">
                  {payment.zelle}
                </div>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 bg-neutral-200 px-3 py-1">
                Zelle
              </span>
            </div>
          )}

          {payment.paypalUS && (
            <div className="p-6 bg-neutral-50 border border-neutral-200 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  PayPal (US)
                </div>
                <div className="text-lg font-medium text-neutral-900">
                  {payment.paypalUS}
                </div>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 bg-neutral-200 px-3 py-1">
                PayPal
              </span>
            </div>
          )}

          {payment.paypalCA && (
            <div className="p-6 bg-neutral-50 border border-neutral-200 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  PayPal (Canada)
                </div>
                <div className="text-lg font-medium text-neutral-900">
                  {payment.paypalCA}
                </div>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 bg-neutral-200 px-3 py-1">
                PayPal
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
