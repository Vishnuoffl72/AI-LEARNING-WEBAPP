import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
    userid:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    title:{
        type: String,
        required: [true, "Please provide title"],
        trim: true
    },
    filename:{
        type: String,
        required: true
    },
    filepath:{
        type: String,
        required: true
    },
    filesize:{
        type: Number,
        required: true
    },
    extractedtext:{
        type: String,
        default: ""
    },
    chunks:[{
        content:{
            type: String,
            required: true
        },
        pagenumber:{
            type: Number,
            default: 0
        },
        chunkindex:{
            type: Number,
            required: true
        }
    }],
    uploaddate:{
        type: Date,
        default: Date.now
    },
    lastaccessed:{
        type: Date,
        default: Date.now
    },
    status:{
        type: String,
        enum:["processing","success","failed"],
        default: "processing"
    }

},{
    timestamps: true
});

documentSchema.index({userid: 1, uploaddate: -1});
const Document = mongoose.model("Document", documentSchema);

export default Document
