// Appointment Manager (Singleton)
class AppointmentManager {
  constructor() {
    if (AppointmentManager.instance) {
      return AppointmentManager.instance;
    }

    this.appointments = [];
    AppointmentManager.instance = this;
  }

  addAppointment(appointment) {
    this.appointments.push(appointment);
  }

  updateAppointment(id, updatedData) {
    const appt = this.appointments.find(a => a.id === id);

    if (appt) {
      Object.assign(appt, updatedData);
    }
  }

  deleteAppointment(id) {
    this.appointments = this.appointments.filter(a => a.id !== id);
  }

  searchAppointment(name) {
    return this.appointments.filter(a =>
      a.studentName.toLowerCase().includes(name.toLowerCase())
    );
  }

  getAll() {
    return this.appointments;
  }
}

module.exports = AppointmentManager;