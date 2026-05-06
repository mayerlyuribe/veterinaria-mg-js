import Owner from '../models/Owner.js';

//GET /api/owners -obtener todos los dueños
export const getOwners = async (req, res) => {
    try{
        const owners = await Owner.find();
        res.json({success: true, data: owners});
    } catch (error){
        res.stauts(500).json({success: false, message: error.message});
    }
};

//GET api/owner/:id -obtener un dueño por ID
export const getOwnerById = async(req, res) => {
    try{
        const owner = await Owner.findById(req.params.id);
        if(!owner){
            return res.stauts(404).json({success: false, message: 'Dueño no encontrado'});
        }
        res.json({success: true, data: owner});
    } catch (error){
        res.status(500).json({success: false, message: error.message});
    }
};

// POST api /owners - crear un dueño
export const createOwner = async(req, res) => {
    try{
        const owner =await Owner.create (req.body);
        res.status(201).json({success: true, data: owner});
    } catch(error){
        res.status(400).json({success: false, message: error.message})
    }
};

// PUTR /api/owners/:id -actualizar un dueño
export const updateOwner =async (req, res) => {
    try{
        const owner =await Owner.findByIdAndUpdate(
            req.params.id, req.body,
            { new: true, runValidators: true}
        );
    if(!owner){
        return res.status(404).json({success: false, message: 'Dueño no encontrado'});
    }
    res.json({success: true, data: owner});
    } catch (error){
        res.status(400).json({success: false, message: error.message});
    }
};

//DELETE /api/owner/:id -elimina un dueño
//AVISO: no elimina en cascada las pets asociadas
export const deleteOwner=async (req, res) =>{
    try{
    const owner = await Owner.findByIdAndDelete(req.params.id);
        if(!owner){
        return res.status(404).json({success: false, message: 'Dueño no encontrado'});
        }
        res.json({success: true, message: 'Dueño eliminado correctamente'})
        }catch(error){
            res.status(500).json({success: false, message: error.message})
        }
}
