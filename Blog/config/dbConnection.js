import mongoose from "mongoose";

const connectToDB = async  () =>{

    console.log(`mongodb+srv://neelwanprashant:${process.env.DATABASE_PASSWORD}@cluster0.fv0rl.mongodb.net/FullStack_Chirag`);
    const {connection} = await mongoose.connect(`mongodb+srv://neelwanprashant:${process.env.DATABASE_PASSWORD}@cluster0.fv0rl.mongodb.net/FullStack_Chirag`)

    if(connection){
        console.log(`Database connected successfully at ${connection.host}:${connection.port}`);
}
}

export default connectToDB;
