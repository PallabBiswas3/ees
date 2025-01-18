
import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const memberSchema = new Schema({
    name: { type: String, required: true },
    rollNo: String,
    position: { type: String, required: true },
    teams: { type: [String], default: [], required: true }
});


const Member = mongoose.models.Member || mongoose.model('Member', memberSchema, 'Student_data'); 

export default Member;