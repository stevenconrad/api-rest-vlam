import express from 'express';
import {
  getStations,
  getStationById,
  createStation,
  replaceStation,
  updateStation,
  deleteStation
} from '../controllers/stationController.js';

const router = express.Router();

router.get('/', getStations);
router.get('/:id', getStationById);
router.post('/', createStation);
router.put('/:id', replaceStation);
router.patch('/:id', updateStation);
router.delete('/:id', deleteStation);

export default router;
