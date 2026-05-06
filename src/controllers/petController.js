import Pet from '../models/Pet.js';

//GET /api/pets -listar todas las mascotas con los datos de los dueños

export const getPets = async (req, res) =>{
    try{
        const pets = await Pet.find().populate('owner');
        res.json({success: true, data: pets});
    } catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
};

//GET /api/pets/:id - obtener una mascota por ID con su dueño
export const getPetById = async (requ, res) =>{
    try{
        const pets = await Pet.findById(req.params.id).populate('owner')
        if(!pet){
            return res.status(404).json({success: false, message: 'Mascota no encontrada'})
        }
        res.json({success: true, data: pet});
    } catch(error){
        res.status(500).json({success: false, message: error.message})
    }
};

//POST /api/pets -crear una mascota
export const createPet = async (req,res) => {
    try{
        const pet = await Pet.create(req.body);
        res.status(201).json ({success: true, data: pet});
    } catch(error){
        res.status(400).json({success:false, message: error.message});
    }
}

//PUT /api/pets/:id - actualizar una mascota
export const updatePet = async (req, res) =>{
    try{
        const pet =await pet.finfByIdAndUpdate(req.params.id, req.body,
            {new: true, runValidators:true}
        );
        if(!pets){
            return res.status(404).json({success:false, message:'Mascota no encontrada'});
        }
        res.json({ success: true, data: pet})
    } catch(error){
        res.status(400).json({success: false, messgae: error.message});
    }
}

//DELETE /api/pets/:id - eliminar una mascota

export const deletePet = async(req, res) =>{
    try{
        const pet = await Pet.findByIdAndDelete(req.params.id);
        if(!pet){
            return res.status(404).json({success:false, message: 'Mascogta no encontrada'});
        }
        res.json({success: true, messgae: 'Mascota eliminada correctamente'})
    } catch (error){
        res.status(500).json({success: false, messgae: error.message})
    }
}