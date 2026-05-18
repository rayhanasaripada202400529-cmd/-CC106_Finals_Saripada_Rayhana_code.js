// TEST CODE (USAGE)
const AppointmentFactory = require("./AppointmentFactory");
const AppointmentManager = require("./AppointmentManager");

const manager = new AppointmentManager();

const a1 = AppointmentFactory.createAppointment(
  "Consultation",
  1,
  "Juan Dela Cruz",
  "2026-05-20",
  "10:00 AM",
  "Math Consultation"
);

const a2 = AppointmentFactory.createAppointment(
  "Guidance",
  2,
  "Maria Santos",
  "2026-05-21",
  "1:00 PM",
  "Thesis Guidance"
);

manager.addAppointment(a1);
manager.addAppointment(a2);

console.log("All Appointments:", manager.getAll());

manager.updateAppointment(1, { time: "11:00 AM" });

console.log("Search Result:", manager.searchAppointment("Juan"));