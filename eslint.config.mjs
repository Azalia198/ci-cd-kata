
export default [
    {
      files: ["**/*.js"],
  
      languageOptions: {
        ecmaVersion: "latest",
        sourceType: "commonjs",
        globals: {
          console: "readonly",
          process: "readonly",
          require: "readonly",
          module: "readonly"
        }
      },
  
      rules: {
        "no-unused-vars": "error",
        "no-undef": "error",
        "semi": ["error", "always"],
        "indent": ["error", 2]
      }
    }
  ];
  