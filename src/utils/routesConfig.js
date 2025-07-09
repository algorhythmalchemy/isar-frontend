// routesConfig.js
import routes from "./routes";

const routesConfig = {
  [routes.HOME]: {
    protected: false,
    guestOnly: false,
  },

  [routes.ISARQAF]: {
    protected: false,
    guestOnly: false,
  },

  [routes.IRBAREG]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [`${process.env.NEXT_PUBLIC_ROLE}`],
  },

  [routes.REGISTER]: {
    guestOnly: true,
    protected: false,
  },
  [routes.UNAUTHORIZED]: {
    protected: false,
    guestOnly: false,
  },
};

export default routesConfig;
