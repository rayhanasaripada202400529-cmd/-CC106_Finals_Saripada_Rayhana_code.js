// Appointment Class
class Appointment {
  constructor(id, studentName, date, time, concern) {
    this.id = id;
    this.studentName = studentName;
    this.date = date;
    this.time = time;
    this.concern = concern;
  }
}

module.exports = Appointment;