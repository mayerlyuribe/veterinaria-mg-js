import mongose from 'mongoose';

const connectDB = async =>{
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URL);
        console.log(`Mongo DB conectado: ${conn.connection.host}`);
    } catch (error){
        console.error(`Error al conectar: ${error.message}`);
        process.exit(1);
    }
};
export default connectDB;