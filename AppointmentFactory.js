// Appointment Factory
const Appointment = require("./Appointment");

class AppointmentFactory {
  static createAppointment(type, id, studentName, date, time, concern) {
    return new Appointment(id, studentName, date, time, concern, type);
  }
}

module.exports = AppointmentFactory;