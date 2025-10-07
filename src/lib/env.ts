type Env = {
  NODE_ENV: 'development' | 'production' | 'test' | undefined;
  MONGODB_URI?: string;
};

export const env: Env = {
  NODE_ENV: process.env.NODE_ENV as Env['NODE_ENV'],
  MONGODB_URI: process.env.MONGODB_URI,
};


