import { getRouteById, getSchedulesByRoute } from "../../models/model.js";
import * as helpers from "../../includes/helpers.js";

export default async (req, res) => {
  const { routeId } = req.params;
  const details = await getRouteById(routeId);
  details.operatingMonths = details.operatingMonths.map(helpers.formatMonth);
  details.schedules = await getSchedulesByRoute(routeId);

  res.render("routes/details", {
    title: "Route Details",
    details,
    helpers,
  });
};
