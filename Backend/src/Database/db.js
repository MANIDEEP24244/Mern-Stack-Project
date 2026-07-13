import mongoose from "mongoose";

const LOCAL_MONGO_URI = "mongodb://127.0.0.1:27017/notesdb";

const getMongoUri = () => {
  const envUri = process.env.MONGO_URI?.trim();
// mongodb+srv://<db_username>:LJNtzAvlUZypjLi6@cluster0.aij1sbl.mongodb.net/notes_db?appName=Cluster0
  if (!envUri) {
    console.warn(
      "MONGO_URI is not set. Falling back to local MongoDB at mongodb://127.0.0.1:27017/notesdb"
    );
    return LOCAL_MONGO_URI;
  }

  if (/<.*?>/.test(envUri)) {
    console.warn(
      "MONGO_URI contains placeholder values. Falling back to local MongoDB at mongodb://127.0.0.1:27017/notesdb"
    );
    return LOCAL_MONGO_URI;
  }

  return envUri;
};

const connectDB = async () => {
  const mongoUri = getMongoUri();

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);

    if (mongoUri !== LOCAL_MONGO_URI) {
      console.warn("Attempting local MongoDB fallback...");
      try {
        await mongoose.connect(LOCAL_MONGO_URI);
        console.log("MongoDB connected successfully to local fallback");
        return;
      } catch (fallbackError) {
        console.error("Local MongoDB fallback failed:", fallbackError);
      }
    }

    process.exit(1); // Exit the process with failure
  }
};

export default connectDB;