import { connectDB } from "@/app/lib/mongodb";
import Form from "@/app/models/Form";

import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req: Request, res: Response) {
  await connectDB();

  const formData = await req.formData();

  const firstName = formData.get("firstName");
  const lastName = formData.get("lastName");
  const email = formData.get("email");
  const dob = formData.get("dob");
  const resStreet1 = formData.get("resStreet1");
  const resStreet2 = formData.get("resStreet2");
  const permStreet1 = formData.get("permStreet1");
  const permStreet2 = formData.get("permStreet2");

  // Handle document uploads
  const documents = [];
  let index = 0;

  while (true) {
    const file = formData.get(`file${index}`);
    const fileName = formData.get(`fileName${index}`);
    const fileType = formData.get(`fileType${index}`);

    if (!fileName) break; 

    let savedFilePath = "";

    if (file && typeof file !== "string") {

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Save file locally
      const uploadDir = path.join(process.cwd(), "public/uploads");
      const filePath = path.join(uploadDir, `${Date.now()}-${file.name}`);
      await writeFile(filePath, buffer);

      savedFilePath = `/uploads/${Date.now()}-${file.name}`;
    }

    documents.push({
      fileName,
      fileType,
      fileUrl: savedFilePath,
    });

    index++;
  }

  // Save to MongoDB
  await Form.create({
    firstName,
    lastName,
    email,
    dob,
    resStreet1,
    resStreet2,
    permStreet1,
    permStreet2,
    documents,
  });

  return Response.json({ message: "Form saved successfully" });
}
