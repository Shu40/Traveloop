import City from '../models/City.model.js';
import asyncWrapper from '../utils/asyncWrapper.js';
import AppError from '../utils/AppError.js';

export const getAllCities = asyncWrapper(async (req, res, next) => {
    // Simple implementation, in real app need pagination, sorting, filtering
    const { country, search, sort } = req.query;
    
    let query = {};
    if (country) query.country = country;
    if (search) query.cityName = { $regex: search, $options: 'i' };

    let mongoQuery = City.find(query);
    
    if (sort) {
        const sortBy = sort.split(',').join(' ');
        mongoQuery = mongoQuery.sort(sortBy);
    } else {
        mongoQuery = mongoQuery.sort('-popularityScore'); // default sort
    }

    const cities = await mongoQuery;

    res.status(200).json({
        success: true,
        results: cities.length,
        data: { cities }
    });
});

export const getCity = asyncWrapper(async (req, res, next) => {
    const city = await City.findById(req.params.id);

    if (!city) {
        return next(new AppError('No city found with that ID', 404));
    }

    res.status(200).json({
        success: true,
        data: { city }
    });
});
