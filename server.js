const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;

const databaseConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("successful connection to MongoDB");
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});