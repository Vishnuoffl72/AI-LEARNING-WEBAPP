import mongoose from "mongoose";

const flashCardSchema = new mongoose.Schema({
    userid:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    documentid:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Document",
        required: true
    },
    cards:[{
        question:{
            type:String,
            required: true
        },
        answer:{
            type: String,
            required: true
        },
        difficulty:{
            type: String,
            enum : ["easy", "medium", "hard"],
            default: "medium"
        },
        lastreviewed:{
            type: Date,
            default: null
        },
        reviewdcount:{
            type: Number,
            default: 0
        },
        isstarred:{
            type: boolean,
            default: false
        }
    }]
},{
    timestamps: true
})

flashCardSchema.index({ userid: 1, documentid: 1});

const FlashCard = mongoose.model("FlashCard", flashCardSchema);

export default FlashCard