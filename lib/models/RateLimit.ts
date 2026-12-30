import mongoose from "mongoose"

export interface IRateLimit {
  _id: string
  count: number
  expiresAt: Date
}

const RateLimitSchema = new mongoose.Schema<IRateLimit>({
  _id: { type: String, required: true },
  count: { type: Number, default: 0 },
  // MongoDB removes each window once it has expired
  expiresAt: { type: Date, required: true, expires: 0 },
})

export default (mongoose.models.RateLimit as mongoose.Model<IRateLimit>) ||
  mongoose.model<IRateLimit>("RateLimit", RateLimitSchema)
