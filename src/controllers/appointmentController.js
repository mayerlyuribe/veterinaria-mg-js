import Appointment from '../models/Appointment.js'
import mongoose from 'mongoose'

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

//GET /api/appointments?status=pending — listar citas
export const getAppointment = async (req, res) => {
    try{
        const {status}= req.query;
        const filter = status ? {status} : {};
        const appointments = await  Appointment.find(filter)
        .populate({
            path: 'pet',
            populate: {path: 'owner'},
        })
        .sort({date: 1});
    }  
}
