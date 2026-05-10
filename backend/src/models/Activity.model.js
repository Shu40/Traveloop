import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Activity must have a title']
    },
    description: String,
    category: {
        type: String,
        enum: ['Adventure', 'Food', 'Nature', 'Culture', 'Luxury', 'Budget', 'Family', 'Nightlife']
    },
    duration: Number, // in minutes
    estimatedCost: Number,
    images: [String],
    ratings: {
        type: Number,
        default: 4.5
    },
    location: {
        type: String,
        required: true
    },
    popularityScore: Number
});

const Activity = mongoose.model('Activity', activitySchema);
export default Activity;
