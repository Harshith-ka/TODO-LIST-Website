import mongoose, { Schema, type Document } from 'mongoose';

export interface INote extends Document {
    title: string;
    content: string;
    color?: string;
    pinned: boolean;
    workspace: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

const NoteSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        content: { type: String, default: '' },
        color: { type: String, default: '#FFFFFF' },
        pinned: { type: Boolean, default: false },
        workspace: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        tags: [{ type: String }],
    },
    { timestamps: true }
);

const Note = mongoose.model<INote>('Note', NoteSchema);
export default Note;
