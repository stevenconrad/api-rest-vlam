import Station from '../models/station.js';

function handleError(res, error) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ success: false, message: error.message });
  }
  return res.status(500).json({ success: false, message: error.message });
}

export async function getStations(req, res) {
  try {
    const stations = await Station.find().sort({ date: -1 }).limit(5);
    res.status(200).json(stations);
  } catch (error) {
    handleError(res, error);
  }
}

export async function getStationById(req, res) {
  try {
    const station = await Station.findOne({ key: req.params.id });
    if (!station) {
      return res.status(404).json({ success: false, message: 'Station introuvable' });
    }
    res.status(200).json(station);
  } catch (error) {
    handleError(res, error);
  }
}

export async function createStation(req, res) {
  try {
    const station = await Station.create(req.body);
    res.status(201).json(station);
  } catch (error) {
    handleError(res, error);
  }
}

export async function replaceStation(req, res) {
  try {
    const station = await Station.findOneAndReplace(
      { key: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!station) {
      return res.status(404).json({ success: false, message: 'Station introuvable' });
    }
    res.status(200).json(station);
  } catch (error) {
    handleError(res, error);
  }
}

export async function updateStation(req, res) {
  try {
    const station = await Station.findOneAndUpdate(
      { key: req.params.id },
      { $set: req.body },
      { new: true, runValidators: true, context: 'query' }
    );
    if (!station) {
      return res.status(404).json({ success: false, message: 'Station introuvable' });
    }
    res.status(200).json(station);
  } catch (error) {
    handleError(res, error);
  }
}

export async function deleteStation(req, res) {
  try {
    const station = await Station.findOneAndDelete({ key: req.params.id });
    if (!station) {
      return res.status(404).json({ success: false, message: 'Station introuvable' });
    }
    res.status(200).json({ success: true, message: 'Station supprimée' });
  } catch (error) {
    handleError(res, error);
  }
}
