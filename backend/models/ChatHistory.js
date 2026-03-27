import mongoose from "mongoose";

const chatHistorySchema = new mongoose.Schema({
    userid:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    documentid:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
        required: true
    },
    mesaages:[{
        role:{
            type: String,
            enum: ["user", "asistant"],
            default: "user"
        },
        content:{
            type: String,
            required: true
        },
        timestamps:{
            type: Date,
            default: Date.now
        },
        releventchunks:{
            type: [Number],
            default: []
        }
    }]
},{
    timestamps: true
})

chatHistorySchema.index({userid: 1, documentid: 1});

const ChatHistory = mongoose.model("ChatHistory", chatHistorySchema);

export default ChatHistory;