/**
 * Configuration Loader
 * Loads variant-specific configurations
 */

import affiliatedGeneralConfig from "../configs/affiliated/general";

/**
 * Get variant configuration based on institution category and college type
 * @param {string} institutionCategory - Institution category (University, Affiliated, Autonomous)
 * @param {string} collegeTypeId - College type ID
 * @returns {Object} Variant configuration
 */
export const getVariantConfig = (institutionCategory, collegeTypeId) => {
  // For now, we only have affiliated/general
  // This will be extended to support all variants
  const variantKey = `${institutionCategory.toLowerCase()}_${collegeTypeId}`;
  
  const configMap = {
    "affiliated_general": affiliatedGeneralConfig,
    // Add more variants here as they are created
    // "university_health_science": universityHealthScienceConfig,
    // "autonomous_general": autonomousGeneralConfig,
  };
  
  const config = configMap[variantKey];
  
  if (!config) {
    console.warn(`Configuration not found for variant: ${variantKey}. Using default.`);
    return affiliatedGeneralConfig; // Fallback to default
  }
  
  return config;
};
