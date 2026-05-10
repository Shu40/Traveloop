import mongoose from 'mongoose';

const checklistSchema = new mongoose.Schema({
    trip: {
        type: mongoose.Schema.ObjectId,
        ref: 'Trip',
        required: true
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    items: [{
        category: {
            type: String,
            enum: ['Clothing', 'Electronics', 'Documents', 'Essentials', 'Medicine', 'Other'],
            default: 'Other'
        },
        name: {
            type: String,
            required: true
        },
        isPacked: {
            type: Boolean,
            default: false
        }
    }]
}, {
    timestamps: true
});

const Checklist = mongoose.model('Checklist', checklistSchema);
export default Checklist;
