// pages/api/materials.js
import connectDB from '../../database/connect-material';
import Material from '../../database/models/material';

export default async function handler(req, res) {
  await connectDB();


  const { year } = req.query;

  try {
    const materials = await Material.find(year ? { year } : {});
    res.status(200).json(materials);
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch materials' });
  }
}
