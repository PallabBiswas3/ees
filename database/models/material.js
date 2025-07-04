
import mongoose from 'mongoose';

const materialSchema = new mongoose.Schema({
  year: String,
  category: String,
  description: String,
  image: String,
  link: String,
});
const Material = mongoose.models.Material || mongoose.model('Material', materialSchema,'study_material');
export default Material;
