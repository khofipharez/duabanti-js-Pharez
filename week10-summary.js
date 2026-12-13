export function summarise(records) {
  const totalRecords = records.length;
  const completed = records.filter((r) => r.status === "completed");
  const totalRevenue = completed.reduce((sum, r) => sum + r.days * r.rate, 0);

  return [
    "Booking Summary Report",
    "----------------------",
    `Total bookings: ${totalRecords}`,
    `Completed bookings: ${completed.length}`,
    `Completed revenue: $${totalRevenue}`
  ].join("\n");
}