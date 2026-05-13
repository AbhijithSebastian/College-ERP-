import React from 'react';
import MetricCard from '@/components/MetricCard';
import AttendanceCalendar from '@/components/AttendanceCalendar';
import RulesNotices from '@/components/RulesNotices';
import GeneralNotices from '@/components/GeneralNotices';
import RecentPaymentsTable from '@/components/RecentPaymentsTable';

export default function DashboardOverview() {
  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Attendance"
          value="98%"
          valueColorClass="text-brand-green"
          progress={98}
          progressColorClass="bg-brand-green"
          subtitle="28 days present this month"
        />
        <MetricCard
          title="Pending Fees"
          value="₹7,800"
          valueColorClass="text-red-600"
          progress={0}
          progressColorClass="bg-transparent"
          subtitle="1 payments pending"
        />
        <MetricCard
          title="Room Details"
          value="Pending"
          valueColorClass="text-orange-500"
          progress={80}
          progressColorClass="bg-orange-500"
          subtitle="Not alloted to room yet"
        />
        <MetricCard
          title="Fee Dues"
          value="1 Payments"
          valueColorClass="text-orange-500"
          progress={80}
          progressColorClass="bg-orange-500"
          subtitle="Advance room rent pending"
        />
      </div>

      {/* Calendar & Rules Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceCalendar />
        <RulesNotices />
      </div>

      {/* General Notices Row */}
      <GeneralNotices />

      {/* Recent Payments Table */}
      <RecentPaymentsTable />
    </div>
  );
}
