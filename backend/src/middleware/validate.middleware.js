import AppError from '../utils/AppError.js';

const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
        const errorMessage = error.details.map((details) => details.message).join(', ');
        return next(new AppError(errorMessage, 400));
    }
    Object.assign(req, req.body);
    return next();
};

export default validate;
