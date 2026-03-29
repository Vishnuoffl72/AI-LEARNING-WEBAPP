import mongoose from "mongoose";

const quizeSchema = new mongoose.Schema({
    userid:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    documentid:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
        required: true
    },
    title:{
        type: String,
        required: true,
        trim: true
    },
    questions:[{
        question:{
            type: String,
            required: true
        },
        options:{
            type: [String],
            required: true,
            validate: [array => array.length === 4, "There must be 4 options"]
        },
        correctanswer:{
            type: String,
            required: true,
        },
        explanation:{
            type: String,
            default: ""
        },
        difficulty:{
            type: String,
            enum: ["easy", "medium", "hard"],
            default: "medium"
        }
    }],
    useranswer:[{
        questionindex:{
            type: Number,
            required: true
        },
        selectedanswer:{
            type: String,
            required: true
        },
        iscorrect:{
            type: Boolean,
            required: true
        },
        answeredat:{
            type: Date,
            default: Date.now
        }
    }],
    score:{
        type: Number,
        default: 0
    },
    totalquestions:{
        type: Number,
        required: true
    },
    completedat:{
        type: Date,
        default: null
    }
},{
    timestamps: true
});

quizeSchema.index({userid : 1, documentid : 1});

const Quize = mongoose.model("Quize", quizeSchema);

export default Quize