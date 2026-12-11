
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const User = require("./models/User");

dotenv.config();

const createModerator = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "moderator@example.com";
    const password = "Moderator@123";

    let moderator = await User.findOne({ email });

    if (moderator) {
      moderator.name = "Moderator";
      moderator.password = password;
      moderator.role = "MODERATOR";

      await moderator.save();

      console.log("Moderator account updated successfully.");
    } else {
      await User.create({
        name: "Moderator",
        email,
        password,
        role: "MODERATOR"
      });

      console.log("Moderator account created successfully.");
    }

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createModerator();
