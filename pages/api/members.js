import connectDB from "../../database/connect";
import Member from "../../database/models/member";

const handler = async (req, res) => {
  await connectDB();

  if (req.method === "GET") {
    try {
      const members = await Member.find();
      // Return 200 with empty array for consistency
      return res.status(200).json(Array.isArray(members) ? members : []);
    } catch (error) {
      console.error("Error fetching members:", error.message);
      return res.status(500).json({ message: "Server error", details: error.message });
    }
  }
  res.status(405).json({ message: "Method Not Allowed" });
};

export default handler;
