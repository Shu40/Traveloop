import User from '../models/User.model.js';
import asyncWrapper from '../utils/asyncWrapper.js';
import AppError from '../utils/AppError.js';

export const updateProfile = asyncWrapper(async (req, res, next) => {
    // Prevent password updates here
    if (req.body.password) {
        return next(new AppError('This route is not for password updates. Please use /updateMyPassword.', 400));
    }

    const filteredBody = {
        name: req.body.name,
        bio: req.body.bio,
        preferredLanguage: req.body.preferredLanguage,
    };

    if (req.file) {
        filteredBody.profileImage = req.file.path; // Multer/Cloudinary updates
    }

    const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        success: true,
        data: {
            user: updatedUser
        }
    });
});

export const deleteAccount = asyncWrapper(async (req, res, next) => {
    await User.findByIdAndDelete(req.user.id);
    // Note: should ideally clean up related user data.
    res.status(204).json({
        success: true,
        data: null
    });
});
