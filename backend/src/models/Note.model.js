import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    trip: {
        type: mongoose.Schema.ObjectId,
        ref: 'Trip'
    },
    stop: {
        type: mongoose.Schema.ObjectId,
        ref: 'Stop'
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const Note = mongoose.model('Note', noteSchema);
export default Note;
