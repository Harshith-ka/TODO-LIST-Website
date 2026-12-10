import mongoose, { Schema, type Document } from 'mongoose';

export interface IRoutine extends Document {
    title: string;
    description?: string;
    workspace: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    steps: {
        text: string;
        completed: boolean;
    }[];
    frequency: 'Daily' | 'Weekly' | 'Custom';
    lastRunDate?: Date;
    history: {
        date: Date;
        completedSteps: number;
        totalSteps: number;
    }[];
    createdAt: Date;
    updatedAt: Date;
}

const RoutineSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        workspace: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        steps: [
            {
                text: { type: String, required: true },
                completed: { type: Boolean, default: false },
            },
        ],
        frequency: {
            type: String,
            enum: ['Daily', 'Weekly', 'Custom'],
            default: 'Daily',
        },
        lastRunDate: { type: Date },
        history: [
            {
                date: { type: Date, default: Date.now },
                completedSteps: { type: Number },
                totalSteps: { type: Number },
            },
        ],
    },
    { timestamps: true }
);

const Routine = mongoose.model<IRoutine>('Routine', RoutineSchema);
export default Routine;
