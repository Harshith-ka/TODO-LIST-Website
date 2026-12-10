import mongoose, { Schema, type Document } from 'mongoose';

export interface ITask extends Document {
    title: string;
    description?: string;
    priority: 'Low' | 'Medium' | 'High';
    status: 'To-Do' | 'Doing' | 'Done';
    dueDate?: Date;
    tags: string[];
    workspace: mongoose.Types.ObjectId;
    assignee?: mongoose.Types.ObjectId;
    checklist: {
        text: string;
        completed: boolean;
    }[];
    comments: {
        user: mongoose.Types.ObjectId;
        text: string;
        createdAt: Date;
    }[];
    createdAt: Date;
    updatedAt: Date;
}

const TaskSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        priority: {
            type: String,
            enum: ['Low', 'Medium', 'High'],
            default: 'Medium',
        },
        status: {
            type: String,
            enum: ['To-Do', 'Doing', 'Done'],
            default: 'To-Do',
        },
        dueDate: { type: Date },
        tags: [{ type: String }],
        workspace: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
        assignee: { type: Schema.Types.ObjectId, ref: 'User' },
        checklist: [
            {
                text: { type: String, required: true },
                completed: { type: Boolean, default: false },
            },
        ],
        comments: [
            {
                user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
                text: { type: String, required: true },
                createdAt: { type: Date, default: Date.now },
            },
        ],
    },
    { timestamps: true }
);

const Task = mongoose.model<ITask>('Task', TaskSchema);
export default Task;
