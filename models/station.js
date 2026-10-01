import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const meteoSchema = new Schema(
  {
    visibility: Number,
    timezone: Number,
    main: {
      temp: Number,
      temp_min: Number,
      temp_max: Number,
      feels_like: Number,
      pressure: Number,
      humidity: Number,
      sea_level: Number,
      grnd_level: Number
    },
    clouds: { all: Number },
    wind: { deg: Number, speed: Number, gust: Number },
    sys: {
      type: Number,
      id: Number,
      country: String,
      sunrise: Number,
      sunset: Number
    },
    coord: { lon: Number, lat: Number },
    weather: [
      {
        id: Number,
        main: String,
        description: String,
        icon: String
      }
    ],
    dt: Number,
    name: String,
    cod: Number,
    id: Number,
    base: String
  },
  { _id: false }
);

const stationSchema = new Schema({
  key: { type: Number, required: [true, 'Le champ key est obligatoire'], unique: true },
  number: { type: Number, required: [true, 'Le champ number est obligatoire'] },
  name: { type: String, required: [true, 'Le champ name est obligatoire'], minlength: 1 },
  bike_stands: { type: Number, required: [true, 'Le champ bike_stands est obligatoire'] },
  available_bikes: { type: Number, required: [true, 'Le champ available_bikes est obligatoire'] },
  available_bike_stands: { type: Number, required: [true, 'Le champ available_bike_stands est obligatoire'] },
  address: { type: String, required: [true, 'Le champ address est obligatoire'], minlength: 1 },
  bonus: { type: Boolean, required: [true, 'Le champ bonus est obligatoire'] },
  last_update: { type: Number, required: [true, 'Le champ last_update est obligatoire'] },
  contract_name: { type: String, required: [true, 'Le champ contract_name est obligatoire'], minlength: 1 },
  banking: { type: Boolean, required: [true, 'Le champ banking est obligatoire'] },
  status: { type: String, required: [true, 'Le champ status est obligatoire'], minlength: 1 },
  lng: { type: Number, required: [true, 'Le champ lng est obligatoire'] },
  lat: { type: Number, required: [true, 'Le champ lat est obligatoire'] },
  date: { type: Date, required: [true, 'Le champ date est obligatoire'] },
  meteo: { type: meteoSchema, required: false },
  scoring: {
    type: [{ comment: String, score: Number }],
    required: false,
    default: []
  }
});

export default model('Station', stationSchema, 'Velam_MS');
