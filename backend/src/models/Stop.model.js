import mongoose from 'mongoose';

const stopSchema = new mongoose.Schema({
    trip: {
        type: mongoose.Schema.ObjectId,
        ref: 'Trip',
        required: true
    },
    cityName: {
        type: String,
        required: true
    },
    country: String,
    arrivalDate: Date,
    departureDate: Date,
    activities: [{
        type: mongoose.Schema.ObjectId,
        ref: 'Activity'
    }],
    notes: String,
    estimatedCost: {
        type: Number,
        default: 0
    },
    orderIndex: {
        type: Number,
        default: 0
    },
    coordinates: {
        lat: Number,
        lng: Number
    }
}, {
    timestamps: true
});

const Stop = mongoose.model('Stop', stopSchema);
export default Stop;
