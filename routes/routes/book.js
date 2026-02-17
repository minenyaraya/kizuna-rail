import {
  createConfirmation,
  getScheduleById,
  getTicketOptionsForRoute,
  calculateTicketPrice
} from "../../models/model.js";
import * as helpers from "../../includes/helpers.js";

const bookingPage = async (req, res) => {
  const { scheduleId } = req.params;

  const schedule = await getScheduleById(scheduleId);

  const ticketOptions = await getTicketOptionsForRoute(schedule.routeId);

  res.render("routes/book", {
    title: "Book Trip",
    schedule,
    ticketOptions,
    helpers
  });
};

const processBookingRequest = async (req, res) => {
  const data = req.body;

  const schedule = await getScheduleById(data.scheduleId);

  const passengers = Array.isArray(data.passengers)
    ? data.passengers
    : data.passengers
    ? [data.passengers]
    : [];

  const pricePerTicket = await calculateTicketPrice(
    schedule.routeId,
    data.ticketClass
  );

  const totalAmount = pricePerTicket * passengers.length;

  const confirmationNum = await createConfirmation({
    ...data,
    passengers,
    pricePerTicket,
    totalAmount
  });

  res.redirect(`/routes/confirmation/${confirmationNum}`);
};

export { bookingPage, processBookingRequest };
