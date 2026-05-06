import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'el nombre de la mascota es obligatorio'],
            trim: true,
        },
        species: {
            type: String,
            enum: ['dog', 'cat', 'bird', 'other'],
            required: [true, 'La especie es obligatoria'],
        },
        age: {
            type: Number,
            min: [0, 'La edad no puede ser negativa'],
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref:'Owner',
            required: [true, 'La mascota debe tener un dueño'],
        },
    },
    { timestamp: true }
);

export default mongoose.model('Pet', petSchema);