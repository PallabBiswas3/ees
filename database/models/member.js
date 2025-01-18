
import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const memberSchema = new Schema({
    name: {type: mongoose.Schema.Types.String, required: true},
    rollNo: {type: mongoose.Schema.Types.String},
    position: {type: mongoose.Schema.Types.String, required: true},
    teams: [{type: mongoose.Schema.Types.String,default: [], required: true}]
});

const Member = mongoose.models.Member || mongoose.model('Member', memberSchema, 'Student_data'); 

export default Member;