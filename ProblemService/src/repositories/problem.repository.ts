import { Iproblem, problems } from "../models/problem.models";

export interface IProblemRepositroy {
  createProblem(problem: Partial<Iproblem>): Promise<Iproblem>;
  getById(id: string): Promise<Iproblem | null>;
  getAllProblems(): Promise<{ problem: Iproblem[]; total: number }>;
  deleteById(id: string): Promise<boolean>;
  updateProblem(
    id: string,
    updateData: Partial<Iproblem>
  ): Promise<Iproblem | null>;
  findByDifficulty(
    difficulty: "easy" | "medium" | "hard"
  ): Promise<Iproblem[]>;
  searchProblems(query: string): Promise<Iproblem[]>;
}

export class problemRepository implements IProblemRepositroy {
  async createProblem(problem: Partial<Iproblem>): Promise<Iproblem> {
    const newProblem = new problems(problem);
    return await newProblem.save();
  }
  async getById(id: string): Promise<Iproblem | null> {
    return await problems.findById(id);
  }
  async getAllProblems(): Promise<{ problem: Iproblem[]; total: number }> {
    const allproblems = await problems.find();
    const total = await problems.countDocuments();
    return { problem: allproblems, total };
  }
  async updateProblem(
    id: string,
    updateData: Partial<Iproblem>
  ): Promise<Iproblem | null> {
    return await problems.findByIdAndUpdate(id, updateData, { new: true });
  }

  async deleteById(id: string): Promise<boolean> {
    const result = problems.findByIdAndDelete(id);
    if (result != null) return true;
    return false;
  }
  async findByDifficulty(difficulty: "easy" | "medium" | "hard"): Promise<Iproblem[]> {
    return await problems.find({ difficulty });
  }
  async searchProblems(query: string): Promise<Iproblem[]> {
      const results = await problems.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } }
    ]
  });

  return results;
  }
}
