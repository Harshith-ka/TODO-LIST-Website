import mongoose, { Schema, type Document } from 'mongoose';

export interface IHabit extends Document {
    title: string;
    description?: string;
    frequency: 'Daily' | 'Weekly';
    workspace: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    streak: number;
    completions: Date[];
    template?: string;
    checklist: {
        text: string;
        completed: boolean;
    }[];
    createdAt: Date;
    updatedAt: Date;
}

const HabitSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        frequency: {
            type: String,
            enum: ['Daily', 'Weekly'],
            default: 'Daily',
        },
        workspace: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        streak: { type: Number, default: 0 },
        completions: [{ type: Date }],
        template: { type: String },
        checklist: [
            {
                text: { type: String, required: true },
                completed: { type: Boolean, default: false },
            },
        ],
    },
    { timestamps: true }
);

const Habit = mongoose.model<IHabit>('Habit', HabitSchema);
export default Habit;
