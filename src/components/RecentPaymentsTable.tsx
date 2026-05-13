import React from 'react';
import { Download } from 'lucide-react';
import SectionHeader from './SectionHeader';

const payments = [
  {
    date: '05 May 2026',
    particulars: 'Mess Fee- May 2026',
    amount: '₹3,900',
    method: 'UPI',
    status: 'Paid',
  },
  {
    date: '05 April 2026',
    particulars: 'Mess Fee- April 2026',
    amount: '₹3,900',
    method: 'UPI',
    status: 'Paid',
  },
  {
    date: '05 March 2026',
    particulars: 'Mess Fee- March 2026',
    amount: '₹3,900',
    method: 'UPI',
    status: 'Paid',
  },
];

export default function RecentPaymentsTable() {
  return (
    <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs">
      <SectionHeader title="Recent Payments" showSeeAll={false} className="mb-5" />

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-border-light/60">
              <th className="pb-3 text-xs font-bold text-gray-800">Date</th>
              <th className="pb-3 text-xs font-bold text-gray-800">Particulars</th>
              <th className="pb-3 text-xs font-bold text-gray-800">Amount</th>
              <th className="pb-3 text-xs font-bold text-gray-800">Payment Method</th>
              <th className="pb-3 text-xs font-bold text-gray-800">Status</th>
              <th className="pb-3 text-xs font-bold text-gray-800">Receipt</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, idx) => (
              <tr key={idx} className="border-b border-border-light/40 last:border-0 hover:bg-gray-50/50 transition-colors">
                <td className="py-4 text-xs sm:text-sm text-gray-600 font-medium">{payment.date}</td>
                <td className="py-4 text-xs sm:text-sm text-gray-600">{payment.particulars}</td>
                <td className="py-4 text-xs sm:text-sm text-gray-600">{payment.amount}</td>
                <td className="py-4 text-xs sm:text-sm text-gray-600">{payment.method}</td>
                <td className="py-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-green-50/60 text-brand-green border border-green-200">
                    {payment.status}
                  </span>
                </td>
                <td className="py-4">
                  <button className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-purple-50/60 text-purple-600 border border-purple-200 hover:bg-purple-50 transition-colors">
                    Download
                    <Download className="w-3 h-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

