import {
  getAllRoutes,
  getListOfRegions,
  getListOfSeasons,
} from "../../models/model.js";

export default async (req, res) => {
    const region = req.query.region;
    const season = req.query.season;

    const regions = await getListOfRegions();
    const routes = await getAllRoutes(region, season);
    const seasons = await getListOfSeasons();

  res.render("routes/list", {
    title: "Scenic Train Routes",
    regions,
    routes,
    seasons,
  });
};
