const express = require('express');
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  updateAppointment,
  deleteAppointment,
} = require('../controllers/appointmentController');

router.route('/')
  .get(getAppointments)
  .post(createAppointment);

router.route('/:id')
  .patch(updateAppointment)
  .delete(deleteAppointment);

module.exports = router;
