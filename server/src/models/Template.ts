import mongoose, { Schema, type Document } from 'mongoose';

export interface ITemplate extends Document {
    name: string;
    type: 'Task' | 'Habit' | 'Routine';
    category: string;
    structure: any; // Flexible JSON for the object structure
    user: mongoose.Types.ObjectId;
    isPublic: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const TemplateSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        type: { type: String, enum: ['Task', 'Habit', 'Routine'], required: true },
        category: { type: String, default: 'General' },
        structure: { type: Schema.Types.Mixed, required: true },
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        isPublic: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const Template = mongoose.model<ITemplate>('Template', TemplateSchema);
export default Template;
