import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
    tripName: {
        type: String,
        required: [true, 'A trip must have a name']
    },
    description: String,
    startDate: Date,
    endDate: Date,
    coverImage: String,
    createdBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: [true, 'A trip must belong to a user']
    },
    visibility: {
        type: String,
        enum: ['private', 'public'],
        default: 'private'
    },
    totalEstimatedBudget: {
        type: Number,
        default: 0
    },
    destinationsCount: {
        type: Number,
        default: 0
    },
    tags: [String],
    status: {
        type: String,
        enum: ['planning', 'ongoing', 'completed', 'cancelled'],
        default: 'planning'
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual populate stops
tripSchema.virtual('stops', {
    ref: 'Stop',
    foreignField: 'trip',
    localField: '_id'
});

const Trip = mongoose.model('Trip', tripSchema);
export default Trip;
