import { z } from "zod"; // always use in the backend, never use in the frontend
import express from "express";

const app = express();

app.use(express.json());

// Define the schema for profile update
const userProfileSchema = z.object({
  name: z.string().min(1, { message: "Name cannot be empty" }),
  email: z.string().email({ message: "Invalid email format" }),
  age: z.number().min(18, { message: "You must be at least 18 years old" }).optional(),
})

type FinalUserSchema = z.infer<typeof userProfileSchema>;

app.put("/user", (req, res) => {
  const { success } = userProfileSchema.safeParse(req.body);
  const updateBody: FinalUserSchema = req.body; // how to assign a type to updateBody?

  if (!success) {
    res.status(411).json({});
    return 
  }
  // update database here
  res.json({
    message: "User updated"
  });
});

app.listen(3000);

// npm i zod 
// npm i express @types/express 

// Refer => zod.dev/?id=type-inference