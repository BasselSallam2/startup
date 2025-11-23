export default function (plop) {
	plop.setHelper("lowerCase", (txt) => {
		return txt.toLowerCase();
	});

	plop.setHelper("upperCase", (txt) => {
		return txt.toUpperCase();
	});

	plop.setHelper("PascalCase", (txt) => {
		return plop.getHelper("pascalCase")(txt);
	});

	plop.setGenerator("module", {
		description: "إنشاء موديول جديد (controller, service, schema, routes, etc.)",

		prompts: [
			{
				type: "input",
				name: "name",
				message: "what is module name",
				validate: (value) => {
					if (/.+/.test(value)) {
						return true;
					}
					return "اسم الموديول مطلوب";
				},
			},
		],

		actions: [
			{
				type: "add",

				path: "src/modules/{{lowerCase name}}/{{lowerCase name}}.controller.ts",

				templateFile: "plop-templates/controller.ts.hbs",
			},
			{
				type: "add",

				path: "src/modules/{{lowerCase name}}/{{lowerCase name}}.interface.ts",

				templateFile: "plop-templates/interface.ts.hbs",
			},
			{
				type: "add",

				path: "src/modules/{{lowerCase name}}/{{lowerCase name}}.routes.ts",

				templateFile: "plop-templates/routes.ts.hbs",
			},
			{
				type: "add",

				path: "src/modules/{{lowerCase name}}/{{lowerCase name}}.schema.ts",

				templateFile: "plop-templates/schema.ts.hbs",
			},
			{
				type: "add",

				path: "src/modules/{{lowerCase name}}/{{lowerCase name}}.service.ts",

				templateFile: "plop-templates/service.ts.hbs",
			},
			{
				type: "add",

				path: "src/modules/{{lowerCase name}}/{{lowerCase name}}.validation.rules.ts",
				templateFile: "plop-templates/validation.rules.ts.hbs",
			},
			{
				type: "add",
				path: "src/modules/{{lowerCase name}}/{{lowerCase name}}.validator.ts",
				templateFile: "plop-templates/validator.ts.hbs",
			},
			(answers) => {
				return `module ${answers.name} created successfully`;
			},
		],
	});
}
