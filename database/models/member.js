import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const memberSchema = new Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    image: { type: String, required: true },
    team:{ type: [String], default: [] },
    twitter: { type: String, default: "" },
    instagram: { type: String, default: "" },
    linkedin: { type: String, default: "" }
});

const Member = mongoose.models.Member || mongoose.model('Member', memberSchema, 'members');

export default Member;
