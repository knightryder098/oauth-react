import { AuthState } from "./store";

interface AuthResult {
  user: AuthState;
}
interface AuthQuery {
  token: string;
  isValid: boolean;
  validDuration: string;
}

const getTokenFromlocalStorage = () => {
  return localStorage.getItem("token");
};

const validateUser = async (token: string) => {
  // make  a db call and check it validity
  const dbQuery = async (): Promise<AuthQuery> => {
    try {
      return {
        token: "lola",
        isValid: true,
        validDuration: new Date().toISOString(),
      };
    } catch (err) {
      throw new Error("Database auth query failed : " + (err as Error).message);
    }
  };
  /*
        it will return 
        {
            token, isValid, validDuration in ms
        }
    */
  const dbAuth = await dbQuery();
  if (!dbAuth.isValid) return null;
  const now = Date.now();
  const validUntil = new Date(dbAuth.validDuration).getTime();
  const buffer = 2 * 60 * 60 * 1000; // 2 hr in ms
  if (now + buffer < validUntil) return null;

  return {
    token: dbAuth.token,
    isValid: dbAuth.isValid,
  };
};

const initiateLogin = async () => {
  //add okta login
  return {
    user: {
      isAuthenticated: false,
      tokenId: "fvdfvdfvdfvdfvdf",
    },
  };
};

export const handleAuth = async (): Promise<AuthResult> => {
  let authObj: AuthResult;
  // first it will check if the browser local storage has a token or not
  const token = getTokenFromlocalStorage();
  if (token?.length) {
    // check if the validity of the token is still valid from a db call
    const validate = await validateUser(token);
    if (validate) {
      authObj = {
        user: {
          isAuthenticated: validate.isValid,
          tokenId: validate.token,
        },
      };
    } else {
      throw new Error("Invalid User");
    }
  } else {
    authObj = initiateLogin();
  }

  return authObj;
};
