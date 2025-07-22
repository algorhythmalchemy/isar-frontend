// generateRoutesConfigPatch.js
import routes from "./routes.js";
import existingConfig from "./routesConfig.js";

const DEFAULT_CONFIG = {
  protected: true,
  guestOnly: false,
  allowedRoles: [],
};

const generateMissingRoutesConfig = (routes, routesConfig) => {
  const missing = {};

  for (const key in routes) {
    const path = routes[key];
    const isDefined = Object.keys(routesConfig).includes(path);
    if (!isDefined) {
      missing[path] = { ...DEFAULT_CONFIG };
    }
  }

  return missing;
};

// Generate patch object
export const patch = generateMissingRoutesConfig(routes, existingConfig);

if (Object.keys(patch).length === 0) {
  console.log("✅ All routes are already configured in routesConfig.");
} else {
  console.log("⚠️ Missing route entries detected:");
  console.table(patch);

  console.log("\n🛠️ Suggested config additions:");
  console.log("---------------------------------------------------");
  console.log(JSON.stringify(patch, null, 2));
}
