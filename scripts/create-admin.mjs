import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline";

const sql = neon(process.env.DATABASE_URL);

function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function askHidden(question) {
  return new Promise((resolve, reject) => {
    if (!process.stdin.isTTY || !process.stdin.setRawMode) {
      reject(new Error("Please run this script in a normal terminal."));
      return;
    }

    process.stdout.write(question);
    let password = "";
    process.stdin.setRawMode(true);
    process.stdin.resume();

    function onData(key) {
      const value = key.toString();

      if (value === "\r" || value === "\n") {
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdin.removeListener("data", onData);
        process.stdout.write("\n");
        resolve(password);
      } else if (value === "\u0003") {
        process.stdin.setRawMode(false);
        process.exit(1);
      } else if (value === "\u007f" || value === "\b") {
        password = password.slice(0, -1);
      } else if (value >= " " && value !== "\u007f") {
        password += value;
      }
    }

    process.stdin.on("data", onData);
  });
}

try {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing.");
  }

  const name = await ask("Administrator name: ");
  const email = (await ask("Administrator email: ")).toLowerCase();
  const password = await askHidden("Choose a password (12+ characters): ");

  if (!name || !email.includes("@") || password.length < 12) {
    throw new Error("Enter a name, valid email, and password of at least 12 characters.");
  }

  const existing = await sql`
    SELECT id FROM users WHERE email = ${email} LIMIT 1
  `;

  if (existing.length > 0) {
    throw new Error("An account with that email already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await sql`
    INSERT INTO users (name, email, password)
    VALUES (${name}, ${email}, ${hashedPassword})
  `;

  console.log("Administrator account created successfully.");
} catch (error) {
  console.error("Account creation failed:", error.message);
  process.exitCode = 1;
}
