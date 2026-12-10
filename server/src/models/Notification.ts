import mongoose, { Schema, type Document } from 'mongoose';

export interface INotification extends Document {
    user: mongoose.Types.ObjectId;
    workspace?: mongoose.Types.ObjectId;
    type: 'Task' | 'Habit' | 'System' | 'Workspace';
    title: string;
    message: string;
    isRead: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const NotificationSchema: Schema = new Schema(
    {
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        workspace: { type: Schema.Types.ObjectId, ref: 'Workspace' },
        type: { type: String, enum: ['Task', 'Habit', 'System', 'Workspace'], required: true },
        title: { type: String, required: true },
        message: { type: String, required: true },
        isRead: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const Notification = mongoose.model<INotification>('Notification', NotificationSchema);
export default Notification;
