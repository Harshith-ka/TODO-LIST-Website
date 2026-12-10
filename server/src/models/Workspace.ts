import mongoose, { Schema, type Document } from 'mongoose';

export interface IWorkspace extends Document {
    name: string;
    owner: mongoose.Types.ObjectId;
    members: {
        user: mongoose.Types.ObjectId;
        role: 'Owner' | 'Admin' | 'Member';
    }[];
    inviteCode: string;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}

const WorkspaceSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        members: [
            {
                user: { type: Schema.Types.ObjectId, ref: 'User' },
                role: {
                    type: String,
                    enum: ['Owner', 'Admin', 'Member'],
                    default: 'Member',
                },
            },
        ],
        inviteCode: { type: String, unique: true },
        description: { type: String },
    },
    { timestamps: true }
);

// Pre-save hook to generate invite code if not exists
WorkspaceSchema.pre<IWorkspace>('save', function (next: any) {
    if (!this.inviteCode) {
        this.inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    }
    next();
});

const Workspace = mongoose.model<IWorkspace>('Workspace', WorkspaceSchema);
export default Workspace;
