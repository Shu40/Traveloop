import Trip from '../models/Trip.model.js';
import Stop from '../models/Stop.model.js';
import asyncWrapper from '../utils/asyncWrapper.js';
import AppError from '../utils/AppError.js';

export const createTrip = asyncWrapper(async (req, res, next) => {
    const { tripName, description, startDate, endDate, visibility, tags } = req.body;

    const trip = await Trip.create({
        tripName,
        description,
        startDate,
        endDate,
        createdBy: req.user.id,
        visibility,
        tags
    });

    res.status(201).json({
        success: true,
        message: 'Trip created successfully',
        data: { trip }
    });
});

export const getAllTrips = asyncWrapper(async (req, res, next) => {
    const trips = await Trip.find({ createdBy: req.user.id });

    res.status(200).json({
        success: true,
        results: trips.length,
        data: { trips }
    });
});

export const getTrip = asyncWrapper(async (req, res, next) => {
    const trip = await Trip.findOne({ _id: req.params.id, createdBy: req.user.id }).populate('stops');

    if (!trip) {
        return next(new AppError('No trip found with that ID', 404));
    }

    res.status(200).json({
        success: true,
        data: { trip }
    });
});

export const updateTrip = asyncWrapper(async (req, res, next) => {
    const trip = await Trip.findOneAndUpdate(
        { _id: req.params.id, createdBy: req.user.id },
        req.body,
        { new: true, runValidators: true }
    );

    if (!trip) {
        return next(new AppError('No trip found with that ID', 404));
    }

    res.status(200).json({
        success: true,
        message: 'Trip updated successfully',
        data: { trip }
    });
});

export const deleteTrip = asyncWrapper(async (req, res, next) => {
    const trip = await Trip.findOne({ _id: req.params.id, createdBy: req.user.id });

    if (!trip) {
        return next(new AppError('No trip found with that ID', 404));
    }
    
    // Also delete associated stops
    await Stop.deleteMany({ trip: trip._id });
    await trip.deleteOne();

    res.status(204).json({
        success: true,
        data: null
    });
});
