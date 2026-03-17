#!/usr/bin/env node

import inquirer from "inquirer";
import fs from "fs-extra";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let projectName = process.argv[2];

async function run() {
	if (!projectName) {
		const answer = await inquirer.prompt([
			{
				type: "input",
				name: "name",
				message: "Project name:",
				default: "opensoft-backend",
			},
		]);

		projectName = answer.name;
	}

	const answers = await inquirer.prompt([
		{
			type: "list",
			name: "db",
			message: "Which database?",
			choices: ["MongoDB", "PostgreSQL", "Supabase", "None"],
		},
		{
			type: "confirm",
			name: "nodemon",
			message: "Install nodemon for development?",
			default: true,
		},
		{
			type: "input",
			name: "author",
			message: "Author name:",
		},
	]);

	const projectPath = path.join(process.cwd(), projectName);

	if (fs.existsSync(projectPath)) {
		console.log("Folder already exists.");
		process.exit(1);
	}

	console.log("Creating project:", projectName);

	fs.mkdirSync(projectPath);

	// copy base template (ESM only)
	fs.copySync(path.join(__dirname, "../templates/base"), projectPath);

	// copy env template
	fs.copySync(
		path.join(__dirname, "../templates/base/.env.example"),
		path.join(projectPath, ".env.example"),
	);

	// database templates
	if (answers.db === "MongoDB") {
		fs.copySync(path.join(__dirname, "../templates/mongo"), projectPath);
	}

	if (answers.db === "PostgreSQL") {
		fs.copySync(
			path.join(__dirname, "../templates/postgres"),
			projectPath,
		);
	}

	if (answers.db === "Supabase") {
		fs.copySync(
			path.join(__dirname, "../templates/supabase"),
			projectPath,
		);
	}

	// create package.json
	const packageJson = {
		name: projectName,
		version: "1.0.0",
		description: "",
		main: "src/server.js",
		author: answers.author,
		license: "ISC",
		type: "module",

		scripts: {
			start: "node src/server.js",
			dev: answers.nodemon
				? "nodemon src/server.js"
				: "node src/server.js",
		},
	};

	fs.writeFileSync(
		path.join(projectPath, "package.json"),
		JSON.stringify(packageJson, null, 2),
	);

	// install base dependencies
	execSync("npm install express cors dotenv", {
		cwd: projectPath,
		stdio: "inherit",
	});

	// database installs
	if (answers.db === "MongoDB") {
		execSync("npm install mongoose", {
			cwd: projectPath,
			stdio: "inherit",
		});
	}

	if (answers.db === "PostgreSQL") {
		execSync("npm install pg", { cwd: projectPath, stdio: "inherit" });
	}

	if (answers.db === "Supabase") {
		execSync("npm install @supabase/supabase-js", {
			cwd: projectPath,
			stdio: "inherit",
		});
	}

	// nodemon install
	if (answers.nodemon) {
		execSync("npm install --save-dev nodemon", {
			cwd: projectPath,
			stdio: "inherit",
		});
	}

	console.log("\nBackend created successfully.");
	console.log("\nNext steps:");
	console.log(`cd ${projectName}`);
	console.log("npm run dev");
}

run();
