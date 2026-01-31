import morgan from 'morgan';

// Crear formato personalizado para morgan
const morganFormat = ':method :url :status :response-time ms - :res[content-length]';

const logger = morgan(morganFormat);

export default logger;
