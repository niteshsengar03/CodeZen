import mongoose from "mongoose";

export interface Iproblem extends mongoose.Document {
  title: string;
  description: "easy" | "medium" | "hard";
  editorial?: string;
  testCase: ItestCase[];
  createdAt?: Date;
  updateAt?: Date;
}

export interface ItestCase extends mongoose.Document {
  input: string;
  output: string;
}

const testCaseSchema = new mongoose.Schema<ItestCase>({
  input: {
    type: String,
    trim: true,
  },
  output: {
    type: String,
    trim: true,
  },
});

const problemSchema = new mongoose.Schema<Iproblem>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxLength: [100, "Title should be less than 100 length"],
    },
    description: {
      type: String,
      enum: {
        values: ["easy", "medium", "hard"],
        message: "Not a correct value",
      },
      required: true,
      trim: true,
    },
    editorial: {
      type: String,
      trim: true,
    },
    testCase: [testCaseSchema],
  },
  { timestamps: true }
);


problemSchema.index({ title: 1 }, { unique: true });
problemSchema.index({ difficulty: 1 }); 

export const problems = mongoose.model('problem',problemSchema)