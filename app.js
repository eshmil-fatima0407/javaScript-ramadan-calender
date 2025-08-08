// JavaScript Concepts: Variables, Loops, Arrays, DOM, Functions, Conditions

const calendarBody = document.getElementById("calendar-body");
const message = document.getElementById("ramadan-message");

// 2026 estimated Ramadan start date (March 10, 2026)
const startDate = new Date("2026-03-10");
const daysOfRamadan = 30;

// Sehr & Iftar time samples (can be static or dynamic by location)
const sehrTime = "04:45 AM";
const iftarTime = "06:30 PM";

// Show Message
message.textContent = `Next Ramadan is expected to start on ${startDate.toDateString()} In Sha Allah.`;

// Generate 30 days calendar
for (let i = 0; i < daysOfRamadan; i++) {
  const currentDate = new Date(startDate);
  currentDate.setDate(currentDate.getDate() + i);

  const row = `
    <tr>
      <td>Day ${i + 1}</td>
      <td>${currentDate.toDateString()}</td>
      <td>${sehrTime}</td>
      <td>${iftarTime}</td>
    </tr>
  `;

  calendarBody.innerHTML += row;
}
