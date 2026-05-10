import mongoose from 'mongoose';

const citySchema = new mongoose.Schema({
    cityName: {
        type: String,
        required: [true, 'City must have a name']
    },
    country: {
        type: String,
        required: [true, 'City must have a country']
    },
    averageCost: Number,
    popularityScore: {
        type: Number,
        default: 0
    },
    image: String,
    description: String,
    region: String,
    coordinates: {
        lat: Number,
        lng: Number
    }
});

const City = mongoose.model('City', citySchema);
export default City;
