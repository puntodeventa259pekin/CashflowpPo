module.exports = {
  apps: [
    {
      name: "cashflow-pro",
      script: "app.js",
      env: {
        PM2_SERVE_PATH: "development", 
        PM2_SERVE_PORT: 3000,
        PM2_SERVE_SPA: "true",
        NODE_ENV: "production",
      },
    },
  ],
};