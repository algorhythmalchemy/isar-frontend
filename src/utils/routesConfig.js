// routesConfig.js
import { ROLES } from "./roles";
import routes from "./routes";

const routesConfig = {
  // Home Route
  [routes?.HOME]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [
      ROLES?.ADMIN,
      ROLES?.DIRECTOR,
      ROLES?.COORDINATOR,
      ROLES?.HEI,
    ],
  },

  // Register Route
  [routes?.REGISTER]: {
    guestOnly: true,
    protected: false,
  },

  // Unauthorized Route
  [routes?.UNAUTHORIZED]: {
    protected: false,
    guestOnly: false,
    allowedRoles: [
      ROLES?.ADMIN,
      ROLES?.DIRECTOR,
      ROLES?.COORDINATOR,
      ROLES?.HEI,
    ],
  },

  // Manage IRBAREG Routes (HEI)
  [routes?.PREVIEW]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.CLARIFICATION]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.IRBAREPORT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // Manage Asssigned Institutes (CO-ORDINATOR)
  [routes?.IRBATABLE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
  },

  [routes?.COORDINATOR_CLARIFICATION_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
  },

  [routes?.COORDINATOR_CLARIFICATION_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
  },

  // Manage ISAR Routes
  [routes?.ISAR]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_UNIVERSITY_DASHBOARD]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [
      ROLES?.HEI,
      // ROLES?.COORDINATOR
      // can add required multiple roles
    ],
  },
};

export default routesConfig;
